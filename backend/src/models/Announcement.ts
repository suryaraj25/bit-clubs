import mongoose, { Schema, Document } from 'mongoose';

export interface IAnnouncement extends Document {
  title: string;
  content: string;
  date: string;
  target: 'all' | 'students' | 'admins';
  author: string;
}

const announcementSchema = new Schema<IAnnouncement>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: String, required: true },
  target: { type: String, enum: ['all', 'students', 'admins'], default: 'all' },
  author: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IAnnouncement>('Announcement', announcementSchema);
