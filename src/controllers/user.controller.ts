import { Request, Response, NextFunction } from 'express';
import { UserModel } from '../models/User.model';
import { ApiResponse, AsyncHandler, RequestWithUser } from '../types';
import { createError } from '../middlewares/errorHandler';
import { UserRole } from '../types/models';

export class UserController {
  /**
   * Get all technicians (Admin only)
   * GET /users/technicians
   */
  static getTechnicians: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      // Only admins can view technicians list
      if (user.role !== UserRole.ADMIN) {
        throw createError('Only admins can view technicians list', 403);
      }

      const technicians = await UserModel.findByRole(UserRole.TECHNICIAN);

      const response: ApiResponse = {
        success: true,
        message: 'Technicians fetched successfully',
        data: technicians,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };
}

