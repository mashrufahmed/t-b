import mongoose from 'mongoose';
import { expressAsyncHandler } from '../lib/async-handler.js';
import {
  BadRequestError,
  NotFoundError,
} from '../middlewares/globalErrorHandler.js';
import Camp from '../models/camp.model.js';
import Registration from '../models/registration.model.js';

const joinCamp = expressAsyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { age, phone, gender, emergencyContact } = req.body;

  const getCamp = await Camp.findById(id);

  if (!getCamp) {
    next(new NotFoundError('Camp with this id does not exist'));
    return;
  }

  const registration = await Registration.create({
    camp: getCamp._id,
    participant: req.auth?.user.id as string,
    age,
    phone,
    gender,
    emergencyContact,
  });

  await Camp.findByIdAndUpdate(getCamp._id, {
    $inc: { participantCount: 1 },
  });

  res.status(200).json({
    status: 'success',
    data: {
      registration,
    },
  });
});

const getMyRegistrations = expressAsyncHandler(async (req, res, next) => {
  const registrations = await Registration.find({
    participant: req.auth?.user.id as string,
  })
    .populate('camp', 'name image dateTime location professional')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    data: {
      registrations,
    },
  });
});

const getAllRegistrationsForOrganizer = expressAsyncHandler(
  async (req, res, next) => {
    const organizerId = req.auth?.user.id;
    if (!organizerId) {
      next(new BadRequestError('Organizer not found'));
      return;
    }

    const { search = '', status = 'all', page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const objectId = new mongoose.Types.ObjectId(organizerId as string);

    const statusFilter: any = {};
    switch (status) {
      case 'paid-confirmed':
        statusFilter.paymentStatus = 'paid';
        statusFilter.confirmationStatus = 'confirmed';
        break;
      case 'paid-pending':
        statusFilter.paymentStatus = 'paid';
        statusFilter.confirmationStatus = 'pending';
        break;
      case 'unpaid':
        statusFilter.paymentStatus = 'unpaid';
        break;
      case 'all':
      default:
        break;
    }

    const searchConditions: any[] = [];
    if (search && String(search).trim()) {
      const regex = { $regex: String(search).trim(), $options: 'i' };
      searchConditions.push(
        { 'campDetails.name': regex },
        { 'participantInfo.name': regex },
        { 'participantInfo.email': regex }
      );
    }

    const pipeline: any[] = [
      {
        $lookup: {
          from: 'camps',
          localField: 'camp',
          foreignField: '_id',
          as: 'campDetails',
        },
      },
      { $unwind: '$campDetails' },

      {
        $match: {
          'campDetails.organizer': objectId,
          ...(Object.keys(statusFilter).length > 0 && statusFilter),
          ...(searchConditions.length > 0 && { $or: searchConditions }),
        },
      },

      {
        $lookup: {
          from: 'users',
          localField: 'participant',
          foreignField: '_id',
          as: 'participantInfo',
          pipeline: [{ $project: { name: 1, email: 1 } }],
        },
      },
      { $unwind: '$participantInfo' },

      {
        $group: {
          _id: '$campDetails._id',
          camp: { $first: '$campDetails' },
          registrations: {
            $push: {
              _id: '$_id',
              participant: {
                _id: '$participantInfo._id',
                name: '$participantInfo.name',
                email: '$participantInfo.email',
              },
              age: '$age',
              phone: '$phone',
              gender: '$gender',
              emergencyContact: '$emergencyContact',
              paymentStatus: '$paymentStatus',
              confirmationStatus: '$confirmationStatus',
              createdAt: '$createdAt',
            },
          },
        },
      },

      {
        $addFields: {
          'camp.participantCount': { $size: '$registrations' },
          'camp.registrations': '$registrations',
        },
      },
      { $replaceRoot: { newRoot: '$camp' } },
      { $sort: { dateTime: -1 } },
      { $skip: skip },
      { $limit: Number(limit) },
    ];

    const countPipeline = pipeline.slice(0, -2);
    countPipeline.push({ $count: 'total' });

    const [data, totalResult] = await Promise.all([
      Registration.aggregate(pipeline),
      Registration.aggregate(countPipeline),
    ]);

    const total = totalResult[0]?.total || 0;

    res.json({
      success: true,
      data,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  }
);

const confirmRegistration = expressAsyncHandler(async (req, res, next) => {
  const registration = await Registration.findByIdAndUpdate(
    req.params.id,
    { confirmationStatus: 'confirmed' },
    { new: true }
  );
  if (!registration) {
    next(new NotFoundError('Registration not found'));
    return;
  }
  res.status(200).json({ message: 'Registration confirmed' });
});

const cancelRegistration = expressAsyncHandler(async (req, res, next) => {
  const registration = await Registration.findById(req.params.id);
  if (!registration) {
    next(new NotFoundError('Registration not found'));
    return;
  }

  if (registration.paymentStatus === 'paid') {
    next(new BadRequestError('Registration is already paid'));
    return;
  }

  await registration.deleteOne();
  await Camp.findByIdAndUpdate(registration.camp, {
    $inc: { participantCount: -1 },
  });

  res.status(200).json({ message: 'Registration canceled' });
});

export {
  cancelRegistration,
  confirmRegistration,
  getAllRegistrationsForOrganizer,
  getMyRegistrations,
  joinCamp,
};
