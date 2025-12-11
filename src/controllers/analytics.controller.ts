import { Request, Response, NextFunction } from 'express';
import { ApiResponse, AsyncHandler, RequestWithUser } from '../types';
import { createError } from '../middlewares/errorHandler';
import { UserRole } from '../types/models';
import { AnalyticsModel } from '../models/Analytics.model';

export interface TechnicianPerformance {
  technician_id: number;
  total_requests: number;
  avg_rating: number | null;
  resolved_count: number;
}

export class AnalyticsController {
  /**
   * Get technician performance analytics
   * GET /analytics/technicianPerformance
   */
  static getTechnicianPerformance: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      // Only admins can view analytics
      if (user.role !== UserRole.ADMIN) {
        throw createError('Only admins can view analytics', 403);
      }

      const performance = await AnalyticsModel.getTechnicianPerformance();

      const response: ApiResponse = {
        success: true,
        message: 'Technician performance data fetched successfully',
        data: performance,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };
}

