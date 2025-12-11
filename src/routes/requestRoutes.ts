import { Router } from 'express';
import { RequestController } from '../controllers/request.controller';
import { asyncHandler } from '../middlewares/errorHandler';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { UserRole } from '../types/models';
import {
  validateCreateRequest,
  validateUpdateStatus,
  validateAssignTechnician,
  validateResidentIdParam,
  validateTechnicianIdParam,
  validateAddFeedback,
} from '../middlewares/request.validator';

const router = Router();

// All request routes require authentication
router.use(authenticate);

// Create request - Residents and Admins
router.post(
  '/create',
  authorize(UserRole.RESIDENT, UserRole.ADMIN),
  validateCreateRequest,
  asyncHandler(RequestController.create)
);

// Get requests by resident - All authenticated users (with role-based filtering)
router.get(
  '/byResident/:id',
  validateResidentIdParam,
  asyncHandler(RequestController.getByResident)
);

// Get requests by technician - Technicians and Admins
router.get(
  '/byTechnician/:id',
  authorize(UserRole.TECHNICIAN, UserRole.ADMIN),
  validateTechnicianIdParam,
  asyncHandler(RequestController.getByTechnician)
);

// Update request status - Technicians and Admins
router.put(
  '/updateStatus',
  authorize(UserRole.TECHNICIAN, UserRole.ADMIN),
  validateUpdateStatus,
  asyncHandler(RequestController.updateStatus)
);

// Assign technician - Admins only
router.put(
  '/assignTechnician',
  authorize(UserRole.ADMIN),
  validateAssignTechnician,
  asyncHandler(RequestController.assignTechnician)
);

// Get all requests - Admins only
router.get(
  '/all',
  authorize(UserRole.ADMIN),
  asyncHandler(RequestController.getAll)
);

// Get requests by status - Admins only
router.get(
  '/byStatus/:status',
  authorize(UserRole.ADMIN),
  asyncHandler(RequestController.getByStatus)
);

// Add feedback - Residents only (for their own requests)
router.put(
  '/addFeedback',
  authorize(UserRole.RESIDENT),
  validateAddFeedback,
  asyncHandler(RequestController.addFeedback)
);

export default router;

