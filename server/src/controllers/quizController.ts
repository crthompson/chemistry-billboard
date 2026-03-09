import { Request, Response } from 'express';
import { getCurrentMonth, getCurrentYear } from '../utils/dateUtils';
import { sqlite } from '../store/sqlite';

const parseQuiz = (row: any) => ({ ...row, _id: String(row.id), questions: JSON.parse(row.questionsJson || '[]') });

export const getQuizzes = async (_req: Request, res: Response) => {
  try {
    const rows = await sqlite.all<any>('SELECT * FROM quizzes ORDER BY year DESC, datetime(createdAt) DESC');
    res.status(200).json(rows.map(parseQuiz));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quizzes', error });
  }
};

export const getCurrentQuiz = async (_req: Request, res: Response) => {
  try {
    const row = await sqlite.get<any>(
      'SELECT * FROM quizzes WHERE month = ? AND year = ? ORDER BY datetime(createdAt) DESC LIMIT 1',
      [getCurrentMonth(), getCurrentYear()]
    );
    if (!row) return res.status(404).json({ message: 'Quiz not found for current month' });
    res.status(200).json(parseQuiz(row));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quiz', error });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const row = await sqlite.get<any>('SELECT * FROM quizzes WHERE id = ?', [Number(req.params.id)]);
    if (!row) return res.status(404).json({ message: 'Quiz not found' });
    res.status(200).json(parseQuiz(row));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quiz', error });
  }
};

export const submitQuizAnswers = async (req: Request, res: Response) => {
  const { quizId, answers } = req.body as { quizId: string; answers: Record<string, string> | string[] };
  try {
    const row = await sqlite.get<any>('SELECT * FROM quizzes WHERE id = ?', [Number(quizId)]);
    if (!row) return res.status(404).json({ message: 'Quiz not found' });
    const questions = JSON.parse(row.questionsJson || '[]');
    let score = 0;
    questions.forEach((q: any, i: number) => {
      const a = Array.isArray(answers) ? answers[i] : (answers as any)[String(i)] ?? (answers as any)[String(q._id)] ?? (answers as any)[i];
      if (a === q.correctAnswer) score += 1;
    });
    res.status(200).json({ score, total: questions.length });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting quiz', error });
  }
};

export const createQuiz = async (req: Request, res: Response) => {
  const { title, month, year, questions } = req.body;
  try {
    const out = await sqlite.run(
      'INSERT INTO quizzes (title, month, year, questionsJson, createdAt) VALUES (?, ?, ?, ?, ?)',
      [title, month, year, JSON.stringify(questions || []), new Date().toISOString()]
    );
    const row = await sqlite.get<any>('SELECT * FROM quizzes WHERE id = ?', [out.lastID]);
    res.status(201).json(parseQuiz(row));
  } catch (error) {
    res.status(500).json({ message: 'Error creating quiz', error });
  }
};

export const updateQuiz = async (req: Request, res: Response) => {
  const { title, month, year, questions } = req.body;
  try {
    const id = Number(req.params.id);
    await sqlite.run('UPDATE quizzes SET title=?, month=?, year=?, questionsJson=? WHERE id=?', [
      title,
      month,
      year,
      JSON.stringify(questions || []),
      id,
    ]);
    const row = await sqlite.get<any>('SELECT * FROM quizzes WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ message: 'Quiz not found' });
    res.status(200).json(parseQuiz(row));
  } catch (error) {
    res.status(500).json({ message: 'Error updating quiz', error });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    const out = await sqlite.run('DELETE FROM quizzes WHERE id = ?', [Number(req.params.id)]);
    if (!out.changes) return res.status(404).json({ message: 'Quiz not found' });
    res.status(200).json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting quiz', error });
  }
};
