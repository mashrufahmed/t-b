import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import {
  globalErrorHandler,
  notFoundHandler,
} from './middlewares/globalErrorHandler.js';
import campRouter from './routes/camp.route.js';
import paymentRouter from './routes/payment.route.js';
import registrationRouter from './routes/registration.route.js';
import userRouter from './routes/user.route.js';

const app = express();

// Allow cross-origin requests
app.set('trust proxy', true);
const clientUrls = process.env.CLIENT_URLS?.split(',') || [];
app.use(
  cors({
    origin: clientUrls,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(cookieParser());

app.use('/api/users', userRouter);
app.use('/api/camps', campRouter);
app.use('/api/registrations', registrationRouter);
app.use('/api/payment', paymentRouter);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
