import mongoose, { Schema, Document } from 'mongoose';

export interface IReport extends Document {
  eventId: string;
  clubId: string;
  clubName: string;
  eventName: string;
  date: string;
  summary: string;
  outcome: string;
  status: 'Submitted' | 'Approved' | 'Rejected';
  feedback?: string;
}

const reportSchema = new Schema<IReport>({
  eventId: { type: String, required: true },
  clubId: { type: String, required: true },
  clubName: { type: String, required: true },
  eventName: { type: String, required: true },
  date: { type: String, required: true },
  summary: { type: String, required: true },
  outcome: { type: String, required: true },
  status: { type: String, enum: ['Submitted', 'Approved', 'Rejected'], default: 'Submitted' },
  feedback: { type: String },
}, { timestamps: true });

export default mongoose.model<IReport>('Report', reportSchema);
