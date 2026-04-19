import mongoose, { Schema, Document } from 'mongoose';

export interface IRegistration extends Document {
  eventId: string;
  studentId: string;
  status: 'Registered' | 'Attended' | 'Missed';
  otpEntered?: boolean;
  registeredAt: string;
}

const registrationSchema = new Schema<IRegistration>({
  eventId: { type: String, required: true },
  studentId: { type: String, required: true },
  status: { type: String, enum: ['Registered', 'Attended', 'Missed'], default: 'Registered' },
  otpEntered: { type: Boolean, default: false },
  registeredAt: { type: String, required: true },
}, { timestamps: true });

registrationSchema.index({ eventId: 1, studentId: 1 }, { unique: true });

export default mongoose.model<IRegistration>('Registration', registrationSchema);
