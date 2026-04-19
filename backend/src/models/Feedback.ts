import mongoose, { Schema, Document } from 'mongoose';

export interface IFeedback extends Document {
  eventId: string;
  studentId: string;
  rating: number;
  comment: string;
  date: string;
}

const feedbackSchema = new Schema<IFeedback>({
  eventId: { type: String, required: true },
  studentId: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, default: '' },
  date: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IFeedback>('Feedback', feedbackSchema);
