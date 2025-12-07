import { Document, model, Schema } from 'mongoose';

export interface ICamp extends Document {
  name: string;
  image: string;
  fees: number;
  description: string;
  dateTime: Date;
  location: string;
  professional: string;
  participantCount: number;
  organizer: string | Schema.Types.ObjectId;
}

const campSchema = new Schema<ICamp>(
  {
    name: {
      type: String,
      required: [true, 'Camp name is required'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Camp image is required'],
    },
    fees: {
      type: Number,
      required: [true, 'Camp fees are required'],
      min: [0, 'Fees cannot be negative'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: [50, 'Description must be at least 50 characters'],
    },
    dateTime: {
      type: Date,
      required: [true, 'Date & time is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    professional: {
      type: String,
      required: [true, 'Healthcare professional name is required'],
      trim: true,
    },
    participantCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    organizer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

campSchema.index({ participantCount: -1 });
campSchema.index({ fees: 1 });
campSchema.index({ name: 'text', location: 'text', professional: 'text' });
campSchema.index({ dateTime: 1 });

const Camp = model<ICamp>('Camp', campSchema);
export default Camp;
