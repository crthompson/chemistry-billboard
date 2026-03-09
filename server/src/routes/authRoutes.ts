import { Router } from 'express';
import { login, register, getCurrentUser } from '../controllers/authController';
import { validateRegistration, validateLogin } from '../middleware/validators';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);
router.get('/me', authenticate, getCurrentUser);

export default router;
