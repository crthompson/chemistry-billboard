import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';

const adminOnly = (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User;

    if (user && user.role === 'admin') {
        return next();
    }

    return res.status(403).json({ message: 'Access denied. Admins only.' });
};

export default adminOnly;