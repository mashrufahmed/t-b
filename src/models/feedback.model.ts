import { Document, model, Schema, Types } from 'mongoose';

interface IFeedback extends Document {
  camp: Types.ObjectId;
  participant: Types.ObjectId;
  participantName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
}

const feedbackSchema = new Schema<IFeedback>(
  {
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
    participantName: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
      enum: [1, 2, 3, 4, 5],
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      minlength: [10, 'Comment must be at least 10 characters'],
    },
  },
  {
    timestamps: true,
  }
);

feedbackSchema.index({ camp: 1, createdAt: -1 });
feedbackSchema.index({ createdAt: -1 });

const Feedback = model<IFeedback>('Feedback', feedbackSchema);
export default Feedback;
