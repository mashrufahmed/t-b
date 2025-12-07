import type { Types } from 'mongoose';
import Stripe from 'stripe';
import { expressAsyncHandler } from '../lib/async-handler.js';
import {
  BadRequestError,
  NotFoundError,
} from '../middlewares/globalErrorHandler.js';
import Payment from '../models/payment.model.js';
import Registration from '../models/registration.model.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2025-11-17.clover',
});

const createPaymentIntent = expressAsyncHandler(async (req, res, next) => {
  const { registrationId } = req.body;

  const reg = await Registration.findById(registrationId)
    .populate('camp')
    .populate('participant');

  if (!reg) {
    next(new NotFoundError('Registration not found'));
  }
  if (reg?.paymentStatus === 'paid') {
    next(new BadRequestError('Registration is already paid'));
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round((reg?.fees as number) * 100), // cents
    currency: 'usd',
    metadata: {
      registrationId,
      participantName: reg?.participantName as string,
      campName: reg?.campName as string,
    },
  });

  res.status(200).json({
    clientSecret: paymentIntent.client_secret,
  });
});

const confirmPayment = expressAsyncHandler(async (req, res, next) => {
  const { registrationId, transactionId } = req.body;

  const reg = await Registration.findById(registrationId);
  if (!reg) {
    next(new NotFoundError('Registration not found'));
    return;
  }

  // Update registration
  reg.paymentStatus = 'paid';
  reg.transactionId = transactionId;
  await reg.save();

  // Save payment record
  await Payment.create({
    registration: reg._id,
    camp: reg.camp,
    participant: req.auth?.user.id as string,
    amount: reg.fees,
    transactionId,
    status: 'completed',
  });

  res.status(200).json({
    status: 'success',
    data: {
      registration: reg,
    },
  });
});

export const getAllPaymentHistory = expressAsyncHandler(async (req, res) => {
  const payments = await Payment.find({
    participant: req.auth?.user.id as string,
  })
    .populate('registration')
    .populate('camp')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    data: {
      payments,
    },
  });
});

export { confirmPayment, createPaymentIntent };
