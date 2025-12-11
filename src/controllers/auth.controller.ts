import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { RegisterRequest, LoginRequest, AuthResponse } from '../types/auth';
import { ApiResponse, AsyncHandler } from '../types';
import { createError } from '../middlewares/errorHandler';

export class AuthController {
  /**
   * Register a new user
   * POST /auth/register
   */
  static register: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const registerData: RegisterRequest = req.body;

      const { user, token } = await AuthService.register(registerData);

      const response: AuthResponse = {
        success: true,
        message: 'User registered successfully',
        token,
        user: {
          id: user.id,
          name: user.name,
          role: user.role,
          contact_info: user.contact_info,
        },
      };

      res.status(201).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Login user
   * POST /auth/login
   */
  static login: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const loginData: LoginRequest = req.body;

      const { user, token } = await AuthService.login(loginData);

      const response: AuthResponse = {
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          role: user.role,
          contact_info: user.contact_info,
        },
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get current user profile
   * GET /auth/me
   */
  static getMe: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as any).user;

      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const response: ApiResponse = {
        success: true,
        message: 'User profile retrieved successfully',
        data: user,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };
}

