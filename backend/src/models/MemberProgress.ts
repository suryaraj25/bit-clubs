import mongoose, { Schema, Document } from 'mongoose';

export interface IMemberProgress extends Document {
  userId: string;
  clubId: string;
  points: number;
  badges: string[];
  rank?: number;
}

const memberProgressSchema = new Schema<IMemberProgress>({
  userId: { type: String, required: true },
  clubId: { type: String, required: true },
  points: { type: Number, default: 0 },
  badges: { type: [String], default: [] },
  rank: { type: Number },
}, { timestamps: true });

memberProgressSchema.index({ userId: 1, clubId: 1 }, { unique: true });

export default mongoose.model<IMemberProgress>('MemberProgress', memberProgressSchema);
