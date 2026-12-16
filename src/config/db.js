
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI =
      process.env.MONGO_URI_PRO ||
      process.env.MONGO_URI_DEV;

    if (!mongoURI) {
      throw new Error('MongoDB connection string is missing');
    }

    await mongoose.connect(mongoURI);

    console.log('MongoDB Connected Successfully!');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
