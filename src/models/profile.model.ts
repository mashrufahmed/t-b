import { model, Schema } from 'mongoose';

export interface IProfile {
  userId: Schema.Types.ObjectId | string;
  phone_number: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  emergency_contact: string;
  registered_camps: Schema.Types.ObjectId[];
}

const profileSchema = new Schema<IProfile>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  phone_number: {
    type: String,
    default: '',
  },
  age: {
    type: Number,
    default: 0,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
  },
  emergency_contact: {
    type: String,
    default: '',
  },
  registered_camps: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Camp',
    },
  ],
});

profileSchema.index({ userId: 1 }, { unique: true });
const Profile = model<IProfile>('Profile', profileSchema);
export default Profile;
