import { Request, Response } from 'express';
import { getCurrentMonth, getCurrentYear } from '../utils/dateUtils';
import { sqlite } from '../store/sqlite';

export const getCurrentBillboard = async (_req: Request, res: Response) => {
  try {
    const row = await sqlite.get<any>(
      'SELECT * FROM billboards WHERE month = ? AND year = ? ORDER BY datetime(createdAt) DESC LIMIT 1',
      [getCurrentMonth(), getCurrentYear()]
    );
    if (!row) return res.status(404).json({ message: 'Current billboard not found' });
    res.json({ ...row, _id: String(row.id) });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving current billboard', error });
  }
};

export const getPreviousBillboards = async (_req: Request, res: Response) => {
  try {
    const rows = await sqlite.all<any>(
      'SELECT * FROM billboards WHERE NOT (month = ? AND year = ?) ORDER BY year DESC, datetime(createdAt) DESC',
      [getCurrentMonth(), getCurrentYear()]
    );
    res.json(rows.map((r) => ({ ...r, _id: String(r.id) })));
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving previous billboards', error });
  }
};

export const createBillboard = async (req: Request, res: Response) => {
  try {
    const { title, content, month, year, imageUrl } = req.body;
    const createdAt = new Date().toISOString();
    const out = await sqlite.run(
      'INSERT INTO billboards (title, content, month, year, imageUrl, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
      [title, content, month, year, imageUrl || '', createdAt]
    );
    const row = await sqlite.get<any>('SELECT * FROM billboards WHERE id = ?', [out.lastID]);
    res.status(201).json({ ...row, _id: String(row.id) });
  } catch (error) {
    res.status(400).json({ message: 'Error creating billboard', error });
  }
};

export const updateBillboard = async (req: Request, res: Response) => {
  try {
    const { title, content, month, year, imageUrl } = req.body;
    const id = Number(req.params.id);
    await sqlite.run(
      'UPDATE billboards SET title=?, content=?, month=?, year=?, imageUrl=? WHERE id=?',
      [title, content, month, year, imageUrl || '', id]
    );
    const row = await sqlite.get<any>('SELECT * FROM billboards WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ message: 'Billboard not found' });
    res.status(200).json({ ...row, _id: String(row.id) });
  } catch (error) {
    res.status(400).json({ message: 'Error updating billboard', error });
  }
};

export const deleteBillboard = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const out = await sqlite.run('DELETE FROM billboards WHERE id = ?', [id]);
    if (!out.changes) return res.status(404).json({ message: 'Billboard not found' });
    res.status(200).json({ message: 'Billboard deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting billboard', error });
  }
};
