import mongoose, { Schema, Document } from 'mongoose';

export interface ICoordinator {
  name: string;
  role: string;
  dept: string;
  image: string;
}

export interface IStudentBearer {
  name: string;
  role: string;
  dept: string;
}

export interface IClub extends Document {
  name: string;
  username: string;
  category: string;
  description: string;
  vision: string;
  mission: string;
  logoUrl: string;
  foundedYear?: string;
  memberCount: number;
  facultyCoordinators: ICoordinator[];
  studentBearers: IStudentBearer[];
}

const coordinatorSchema = new Schema<ICoordinator>({
  name: { type: String, required: true },
  role: { type: String, required: true },
  dept: { type: String, required: true },
  image: { type: String, default: '' },
}, { _id: false });

const studentBearerSchema = new Schema<IStudentBearer>({
  name: { type: String, required: true },
  role: { type: String, required: true },
  dept: { type: String, required: true },
}, { _id: false });

const clubSchema = new Schema<IClub>({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: { type: String, default: '' },
  vision: { type: String, default: '' },
  mission: { type: String, default: '' },
  logoUrl: { type: String, default: '' },
  foundedYear: { type: String },
  memberCount: { type: Number, default: 0 },
  facultyCoordinators: { type: [coordinatorSchema], default: [] },
  studentBearers: { type: [studentBearerSchema], default: [] },
}, { timestamps: true });

export default mongoose.model<IClub>('Club', clubSchema);
