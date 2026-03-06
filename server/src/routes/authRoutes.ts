import { Router } from 'express';
import { login, register } from '../controllers/authController';
import { validateRegistration, validateLogin } from '../middleware/validators';

const router = Router();

// Route for user registration
router.post('/register', validateRegistration, register);

// Route for user login
router.post('/login', validateLogin, login);

export default router;