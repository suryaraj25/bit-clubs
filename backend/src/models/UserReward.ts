import mongoose, { Schema, Document } from 'mongoose';

export interface IUserReward extends Document {
  userId: string;
  rewardId: string;
  redeemedAt: string;
}

const userRewardSchema = new Schema<IUserReward>({
  userId: { type: String, required: true },
  rewardId: { type: String, required: true },
  redeemedAt: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IUserReward>('UserReward', userRewardSchema);
