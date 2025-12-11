import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';
import { asyncHandler } from '../middlewares/errorHandler';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { UserRole } from '../types/models';

const router = Router();

// All analytics routes require authentication
router.use(authenticate);

// Get technician performance - Admins only
router.get(
  '/technicianPerformance',
  authorize(UserRole.ADMIN),
  asyncHandler(AnalyticsController.getTechnicianPerformance)
);

export default router;

