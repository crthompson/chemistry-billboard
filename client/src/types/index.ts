export interface Billboard {
  id: string;
  title: string;
  content: string;
  month: string;
  year: number;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
}

export interface DrawingEntry {
  id: string;
  name: string;
  email: string;
  submittedAt: Date;
}

export interface Winner {
  id: string;
  name: string;
  drawingEntryId: string;
  wonAt: Date;
}

export interface User {
  id: string;
  username: string;
  password: string;
  isAdmin: boolean;
}