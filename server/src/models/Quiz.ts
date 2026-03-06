import mongoose, { Schema, Document } from 'mongoose';

export interface IQuiz extends Document {
    title: string;
    questions: Array<{
        question: string;
        options: string[];
        correctAnswer: string;
    }>;
    createdAt: Date;
    updatedAt: Date;
}

const QuizSchema: Schema = new Schema({
    title: { type: String, required: true },
    questions: [{
        question: { type: String, required: true },
        options: { type: [String], required: true },
        correctAnswer: { type: String, required: true }
    }],
}, {
    timestamps: true
});

export default mongoose.model<IQuiz>('Quiz', QuizSchema);