import { Router } from 'express';
import {
  confirmPayment,
  createPaymentIntent,
  getAllPaymentHistory,
} from '../controllers/payment.controller.js';

const paymentRouter = Router();

paymentRouter.post('/create-payment-intent', createPaymentIntent);
paymentRouter.post('/confirm-payment', confirmPayment);
paymentRouter.get('/get-all-payments', getAllPaymentHistory);

export default paymentRouter;
