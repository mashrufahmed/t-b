import { expressAsyncHandler } from '../lib/async-handler.js';
import {
  ConflictError,
  NotFoundError,
} from '../middlewares/globalErrorHandler.js';
import Camp from '../models/camp.model.js';

const createCamp = expressAsyncHandler(async (req, res, next) => {
  const organizerId = req.auth?.user.id;
  const {
    name,
    image,
    fees,
    description,
    dateTime,
    location,
    professional,
    participantCount,
  } = req.body;

  const exitingCamp = await Camp.findOne({ name });
  if (exitingCamp) {
    next(new ConflictError('Camp with this name already exists'));
  }
  console.log(organizerId);

  const newCamp = await Camp.create({
    name,
    image,
    fees,
    description,
    dateTime,
    location,
    professional,
    participantCount,
    organizer: organizerId as string,
  });

  res.status(201).json({
    status: 'success',
    data: {
      camp: newCamp,
    },
  });
});

const getACamp = expressAsyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const getCamp = await Camp.findById(id);
  if (!getCamp) {
    next(new NotFoundError('Camp with this id does not exist'));
  }
  res.status(200).json({
    status: 'success',
    data: {
      camp: getCamp,
    },
  });
});

const editCamp = expressAsyncHandler(async (req, res, next) => {
  const campId = req.params.id;
  const updatedCamp = await Camp.findByIdAndUpdate(campId, req.body, {
    new: true,
  });
  if (!updatedCamp) {
    next(new NotFoundError('Camp with this id does not exist'));
  }
  res.status(200).json({
    status: 'success',
    data: {
      camp: updatedCamp,
    },
  });
});

const deleteCamp = expressAsyncHandler(async (req, res, next) => {
  const campId = req.params.id;
  const deletedCamp = await Camp.findByIdAndDelete(campId);
  if (!deletedCamp) {
    next(new NotFoundError('Camp with this id does not exist'));
  }
  res.status(200).json({
    status: 'success',
    data: {
      camp: deletedCamp,
    },
  });
});

const getAllCamps = expressAsyncHandler(async (req, res, next) => {
  const {
    search,
    sort,
    page = 1,
    limit = 6,
  } = req.query as {
    search?: string;
    sort?: 'fees' | 'participantCount';
    page?: string;
    limit?: string;
  };

  // Validate and sanitize pagination values
  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.max(1, Math.min(100, Number(limit) || 6));

  // Build query
  const query: CampFilterQuery = {};

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    query.name = regex;
  }

  // Build sort option
  let sortOption: CampSort = {};
  if (sort === 'fees') {
    sortOption = { fees: -1 };
  } else if (sort === 'participantCount') {
    sortOption = { participantCount: -1 };
  } else {
    sortOption = { dateTime: -1 };
  }

  // Get total count for pagination
  const totalCamps = await Camp.countDocuments(query);

  // Fetch camps with pagination
  const camps = await Camp.find(query)
    .sort(sortOption)
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  // Calculate pagination metadata
  const totalPages = Math.ceil(totalCamps / limitNum);

  res.status(200).json({
    status: 'success',
    data: {
      camps,
    },
    pagination: {
      total: totalCamps,
      page: pageNum,
      limit: limitNum,
      totalPages: totalPages,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1,
    },
  });
});

// const getAllCampsByLocation = expressAsyncHandler(async (req, res, next) => {});

export { createCamp, deleteCamp, editCamp, getACamp, getAllCamps };
