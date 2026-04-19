import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let mongoUri = process.env.MONGODB_URI || '';

export const connectDB = async (): Promise<void> => {
  try {
    // If no external MongoDB URI is configured, use in-memory server
    if (!mongoUri || mongoUri.includes('127.0.0.1') || mongoUri.includes('localhost')) {
      try {
        // Try connecting to local MongoDB first
        await mongoose.connect(mongoUri || 'mongodb://127.0.0.1:27017/bit-club-portal', {
          serverSelectionTimeoutMS: 3000,
        });
        console.log('✅ Connected to local MongoDB');
        return;
      } catch {
        console.log('⚠️  Local MongoDB not available, starting in-memory server...');
        const { MongoMemoryServer } = await import('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        mongoUri = mongod.getUri();
        await mongoose.connect(mongoUri);
        console.log('✅ Connected to in-memory MongoDB');
        return;
      }
    }

    // External MongoDB (Atlas, etc.)
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

export default connectDB;
