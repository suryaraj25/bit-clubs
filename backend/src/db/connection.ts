import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || '';

export const connectDB = async (): Promise<void> => {
  try {
    if (!MONGODB_URI) {
      console.error('❌ MONGODB_URI environment variable is not set!');
      console.error('   Set it in your .env file or Render environment variables.');
      console.error('   Example: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/bit-club-portal');
      process.exit(1);
    }

    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;
