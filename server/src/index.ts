import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app';

dotenv.config();

const port = Number(process.env.PORT || 3000);
const mongoUri = process.env.MONGODB_URI || process.env.DB_URI;

const start = async () => {
  try {
    if (mongoUri) {
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB');
    } else {
      console.warn('MONGODB_URI/DB_URI not set; starting without database connection');
    }

    app.listen(port, '0.0.0.0', () => {
      console.log(`Server listening on ${port}`);
    });
  } catch (error) {
    console.error('Startup error:', error);
    process.exit(1);
  }
};

start();
