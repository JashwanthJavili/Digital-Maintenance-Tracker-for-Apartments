import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { asyncHandler } from '../middlewares/errorHandler';
import { validateRegister, validateLogin } from '../middlewares/auth.validator';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// Public routes
router.post('/register', validateRegister, asyncHandler(AuthController.register));
router.post('/login', validateLogin, asyncHandler(AuthController.login));

// Protected routes
router.get('/me', authenticate, asyncHandler(AuthController.getMe));

export default router;

