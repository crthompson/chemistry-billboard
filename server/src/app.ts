import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { json } from 'body-parser';
import billboardRoutes from './routes/billboardRoutes';
import quizRoutes from './routes/quizRoutes';
import drawingRoutes from './routes/drawingRoutes';
import authRoutes from './routes/authRoutes';
import errorHandler from './middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(json());

// Routes
app.use('/api/billboards', billboardRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/drawings', drawingRoutes);
app.use('/api/auth', authRoutes);

// Error handling middleware
app.use(errorHandler);

// Database connection
mongoose.connect(process.env.MONGODB_URI as string, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch(err => {
    console.error('Database connection error:', err);
});