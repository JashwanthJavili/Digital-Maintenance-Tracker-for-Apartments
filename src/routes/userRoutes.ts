import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { asyncHandler } from '../middlewares/errorHandler';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { UserRole } from '../types/models';

const router = Router();

// All user routes require authentication
router.use(authenticate);

// Get technicians - Admins only
router.get(
  '/technicians',
  authorize(UserRole.ADMIN),
  asyncHandler(UserController.getTechnicians)
);

export default router;

