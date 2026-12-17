
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI_PRO;

    if (!mongoURI) {
      throw new Error('MONGO_URI_PRO is missing from environment variables');
    }

    await mongoose.connect(mongoURI);

    console.log('MongoDB Atlas Connected Successfully!');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message);
    throw error;
  }
};

export default connectDB;
