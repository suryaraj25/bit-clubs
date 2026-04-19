import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  clubId: string;
  name: string;
  date: string;
  endDate?: string;
  time?: string;
  venue: string;
  description: string;
  objectives: string[];
  rounds?: string[];
  status: 'Upcoming' | 'Live' | 'Completed';
  otp?: string;
  otpExpiry?: number;
  posterUrl: string;
  registeredCount: number;
}

const eventSchema = new Schema<IEvent>({
  clubId: { type: String, required: true },
  name: { type: String, required: true },
  date: { type: String, required: true },
  endDate: { type: String },
  time: { type: String },
  venue: { type: String, required: true },
  description: { type: String, default: '' },
  objectives: { type: [String], default: [] },
  rounds: { type: [String] },
  status: { type: String, enum: ['Upcoming', 'Live', 'Completed'], default: 'Upcoming' },
  otp: { type: String },
  otpExpiry: { type: Number },
  posterUrl: { type: String, default: '' },
  registeredCount: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model<IEvent>('Event', eventSchema);
