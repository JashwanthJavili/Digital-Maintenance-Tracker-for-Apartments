/**
 * Role Middleware Usage Examples
 * This file demonstrates how to use the role-based authorization middlewares
 */

import { Router } from 'express';
import { requireResident, requireTechnician, requireAdmin } from './auth.middleware';
import { asyncHandler } from './errorHandler';

const router = Router();

// Example 1: Resident-only route
router.post(
  '/resident/create-request',
  requireResident,
  asyncHandler(async (_req, res) => {
    // User is guaranteed to be a Resident
    // ... your logic here
    res.json({ success: true, message: 'Request created' });
  })
);

// Example 2: Technician-only route
router.get(
  '/technician/my-assignments',
  requireTechnician,
  asyncHandler(async (_req, res) => {
    // User is guaranteed to be a Technician
    // ... your logic here
    res.json({ success: true, data: [] });
  })
);

// Example 3: Admin-only route
router.delete(
  '/admin/users/:id',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    // User is guaranteed to be an Admin
    // ... your logic here
    res.json({ success: true, message: 'User deleted' });
  })
);

// Example 4: Combining with validation middleware
import { validateCreateRequest } from './request.validator';

router.post(
  '/resident/requests',
  requireResident,
  validateCreateRequest,
  asyncHandler(async (_req, res) => {
    // User is Resident, request is validated
    res.json({ success: true });
  })
);

export default router;

