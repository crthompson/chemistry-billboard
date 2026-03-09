import { Request, Response, NextFunction } from 'express';
import { sqlite } from '../store/sqlite';

const adminOnly = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.userId) return res.status(401).json({ message: 'Not authenticated' });
    if (req.userId === 'local-admin') return next();

    const user = await sqlite.get<any>('SELECT isAdmin FROM users WHERE id = ?', [Number(req.userId)]);
    if (user?.isAdmin) return next();

    return res.status(403).json({ message: 'Access denied. Admins only.' });
  } catch (error) {
    return res.status(500).json({ message: 'Authorization check failed', error });
  }
};

export default adminOnly;
