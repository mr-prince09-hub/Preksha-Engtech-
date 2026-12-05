import mongoose from 'mongoose';
import dns from 'node:dns';


if (process.env.NODE_ENV !== 'production') {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}
const connectDB = async () => {
  const isProd = process.env.NODE_ENV === 'production';
  const uri = process.env.MONGO_URI || (isProd ? '' : 'mongodb://127.0.0.1:27017/preksha-engtech');

  if (!uri) {
    console.error('FATAL: MONGO_URI is required in production.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    if (isProd) {
      process.exit(1);
    }
    return null;
  }
};

export default connectDB;
