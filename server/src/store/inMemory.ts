import { randomUUID } from 'crypto';

export type MemoryBillboard = {
  _id: string;
  title: string;
  content: string;
  month: string;
  year: number;
  imageUrl?: string;
  createdAt: Date;
};

export type MemoryQuiz = {
  _id: string;
  title: string;
  month: string;
  year: number;
  questions: Array<{ question: string; options: string[]; correctAnswer: string }>;
  createdAt: Date;
};

export const memory = {
  billboards: [] as MemoryBillboard[],
  quizzes: [] as MemoryQuiz[],
};

export const newId = () => randomUUID();
