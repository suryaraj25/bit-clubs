import mongoose, { Schema, Document } from 'mongoose';

export interface IReward extends Document {
  name: string;
  description: string;
  pointsCost: number;
  imageUrl: string;
}

const rewardSchema = new Schema<IReward>({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  pointsCost: { type: Number, required: true },
  imageUrl: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model<IReward>('Reward', rewardSchema);
