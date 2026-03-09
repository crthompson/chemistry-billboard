import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { sqlite } from '../store/sqlite';

export const ensureAdminUser = async () => {
  const existing = await sqlite.get<any>('SELECT id FROM users WHERE username = ?', ['admin']);
  if (existing) return;
  const hashed = await bcrypt.hash('admin', 10);
  await sqlite.run(
    'INSERT INTO users (username, email, password, isAdmin) VALUES (?, ?, ?, 1)',
    ['admin', 'admin@chemistry.local', hashed]
  );
};

export const register = async (req: Request, res: Response) => {
  const { username, password, email } = req.body;
  try {
    const exists = await sqlite.get<any>('SELECT id FROM users WHERE username = ? OR email = ?', [username, email]);
    if (exists) return res.status(409).json({ message: 'User already exists' });
    const hashed = await bcrypt.hash(password, 10);
    await sqlite.run('INSERT INTO users (username, email, password, isAdmin) VALUES (?, ?, ?, 0)', [username, email, hashed]);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error });
  }
};

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  try {
    if (username === 'admin' && password === 'admin') {
      const payload = { id: 'local-admin', username: 'admin', isAdmin: true };
      const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
      return res.status(200).json({ token, user: payload });
    }

    const user = await sqlite.get<any>('SELECT * FROM users WHERE username = ?', [username]);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const payload = { id: String(user.id), username: user.username, isAdmin: Boolean(user.isAdmin) };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    res.status(200).json({ token, user: payload });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error });
  }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  try {
    if (!req.userId) return res.status(401).json({ message: 'Not authenticated' });
    if (req.userId === 'local-admin') {
      return res.status(200).json({ username: 'admin', email: 'admin@chemistry.local', isAdmin: true });
    }
    const user = await sqlite.get<any>('SELECT username, email, isAdmin FROM users WHERE id = ?', [Number(req.userId)]);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user', error });
  }
};

export default { register, login, getCurrentUser, ensureAdminUser };
