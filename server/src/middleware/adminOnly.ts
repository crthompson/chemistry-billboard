import { Request, Response, NextFunction } from 'express';
import User from '../models/User';

const adminOnly = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const user = await User.findById(req.userId);
    if (user && (user as any).isAdmin) {
      return next();
    }

    return res.status(403).json({ message: 'Access denied. Admins only.' });
  } catch (error) {
    return res.status(500).json({ message: 'Authorization check failed', error });
  }
};

export default adminOnly;
