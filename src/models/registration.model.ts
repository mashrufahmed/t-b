// models/Registration.ts
import { Document, model, Schema, Types } from 'mongoose';

export interface IRegistration extends Document {
  camp: Types.ObjectId;
  participant: Types.ObjectId;
  campName: string;
  fees: number;
  location: string;
  professional: string;

  participantName: string;
  participantEmail: string;

  age: number;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  emergencyContact: string;

  paymentStatus: 'unpaid' | 'paid';
  confirmationStatus: 'pending' | 'confirmed';
  transactionId?: string;
}

const registrationSchema = new Schema<IRegistration>(
  {
    camp: {
      type: Schema.Types.ObjectId,
      ref: 'Camp',
      required: true,
    },
    participant: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true,
    },
    emergencyContact: {
      type: String,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid'],
      default: 'unpaid',
    },
    confirmationStatus: {
      type: String,
      enum: ['pending', 'confirmed'],
      default: 'pending',
    },
    transactionId: {
      type: String,
      sparse: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for fast queries
registrationSchema.index({ participant: 1 });
registrationSchema.index({ camp: 1 });
registrationSchema.index({ paymentStatus: 1 });
registrationSchema.index({ confirmationStatus: 1 });

const Registration = model<IRegistration>('Registration', registrationSchema);
export default Registration;
