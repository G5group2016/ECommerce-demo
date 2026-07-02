import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let isConnected = false;

export const connectDB = async () => {
  if (process.env.NODE_ENV === 'test') return false;
  
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn('\x1b[33m%s\x1b[0m', '⚠️  MONGODB_URI is not defined. Falling back to Mock In-Memory Database.');
    isConnected = false;
    return false;
  }

  try {
    // Set connection timeout to 3 seconds for quick failover to mock db
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log('\x1b[32m%s\x1b[0m', `🚀 MongoDB Connected: ${conn.connection.host}`);
    isConnected = true;
    return true;
  } catch (error) {
    console.warn('\x1b[33m%s\x1b[0m', '⚠️  MongoDB Connection Failed. Falling back to Mock In-Memory Database.');
    console.error(error.message);
    isConnected = false;
    return false;
  }
};

export const checkConnection = () => {
  return isConnected && mongoose.connection.readyState === 1;
};
