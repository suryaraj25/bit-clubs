import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  username: string;
  name: string;
  password: string;
  role: 'super_admin' | 'club_admin' | 'student';
  department?: string;
  batch?: string;
  phone?: string;
  clubId?: string;
  joinedClubIds: string[];
  points: number;
  badges: string[];
}

const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['super_admin', 'club_admin', 'student'], required: true },
  department: { type: String },
  batch: { type: String },
  phone: { type: String },
  clubId: { type: String },
  joinedClubIds: { type: [String], default: [] },
  points: { type: Number, default: 0 },
  badges: { type: [String], default: [] },
}, { timestamps: true });

export default mongoose.model<IUser>('User', userSchema);
