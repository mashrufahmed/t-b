// models/Payment.ts
import { Document, model, Schema, Types } from 'mongoose';

export interface IPayment extends Document {
  registration: Types.ObjectId; // ref to Registration
  camp: Types.ObjectId; // ref to Camp
  participant: Types.ObjectId; // ref to User
  amount: number; // in USD (matches Registration.fees)
  transactionId: string; // Stripe payment_intent.id
  status: 'pending' | 'completed' | 'failed'; // payment outcome
}

const paymentSchema = new Schema<IPayment>(
  {
    registration: {
      type: Schema.Types.ObjectId,
      ref: 'Registration',
      required: true,
      index: true, // for fast lookup in Payment History
    },
    camp: {
      type: Schema.Types.ObjectId,
      ref: 'Camp',
      required: true,
      index: true,
    },
    participant: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: [0, 'Amount cannot be negative'],
    },
    transactionId: {
      type: String,
      required: true,
      unique: true, // ensures no duplicate Stripe payments
      index: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for fast queries in Participant Dashboard (Payment History)
paymentSchema.index({ participant: 1, createdAt: -1 }); // for sorting by date
paymentSchema.index({ camp: 1, status: 1 }); // for analytics

const Payment = model<IPayment>('Payment', paymentSchema);
export default Payment;
