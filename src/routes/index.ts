import { Router } from 'express';
import exampleRoutes from './exampleRoutes';
import authRoutes from './authRoutes';
import requestRoutes from './requestRoutes';
import userRoutes from './userRoutes';
import analyticsRoutes from './analyticsRoutes';

const router = Router();

// Health check route
router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/api/examples', exampleRoutes);
router.use('/auth', authRoutes);
router.use('/requests', requestRoutes);
router.use('/users', userRoutes);
router.use('/analytics', analyticsRoutes);

export default router;

