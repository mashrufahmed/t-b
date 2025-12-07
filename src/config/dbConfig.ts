import mongoose from 'mongoose';

export const connectToDatabase = async () => {
  try {
    const dbUri = process.env.DB_URI;
    if (!dbUri) {
      throw new Error('DB_URI is not defined in environment variables');
    }
    const connection = await mongoose.connect(dbUri);
    // Assume connection is successful
    console.log(`Connected to database: ${connection.connection.name}`);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};
