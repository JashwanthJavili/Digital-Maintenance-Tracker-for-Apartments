import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { RequestWithUser } from '../types';
import { createError } from './errorHandler';
import { UserRole } from '../types/models';

/**
 * JWT Authentication Middleware
 * Verifies JWT token and attaches user to request
 */
export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('No token provided', 401);
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const payload = AuthService.verifyToken(token);

    // Attach user info to request
    (req as RequestWithUser).user = {
      id: payload.userId,
      email: payload.email || '',
      role: payload.role,
    };

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Authentication failed', 401));
    }
  }
};

/**
 * Role-based authorization middleware
 * Checks if user has required role(s)
 */
export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const user = (req as RequestWithUser).user;

      if (!user) {
        throw createError('User not authenticated', 401);
      }

      if (!user.role || !allowedRoles.includes(user.role as UserRole)) {
        throw createError('Insufficient permissions', 403);
      }

      next();
    } catch (error: any) {
      if (error.statusCode) {
        next(error);
      } else {
        next(createError('Authorization failed', 403));
      }
    }
  };
};

/**
 * Optional authentication middleware
 * Attaches user if token is present, but doesn't fail if missing
 */
export const optionalAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const payload = AuthService.verifyToken(token);
      (req as RequestWithUser).user = {
        id: payload.userId,
        email: payload.email || '',
        role: payload.role,
      };
    }
    next();
  } catch (error) {
    // Ignore errors for optional auth
    next();
  }
};

/**
 * Require Resident Role Middleware
 * Verifies JWT token and ensures user has Resident role
 * Returns 403 if user is not a Resident
 */
export const requireResident = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // First authenticate the user
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('No token provided', 401);
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const payload = AuthService.verifyToken(token);

    // Attach user info to request
    (req as RequestWithUser).user = {
      id: payload.userId,
      email: payload.email || '',
      role: payload.role,
    };

    // Check if user has Resident role
    if (payload.role !== UserRole.RESIDENT) {
      throw createError('Access denied. Resident role required', 403);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Authentication failed', 401));
    }
  }
};

/**
 * Require Technician Role Middleware
 * Verifies JWT token and ensures user has Technician role
 * Returns 403 if user is not a Technician
 */
export const requireTechnician = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // First authenticate the user
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('No token provided', 401);
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const payload = AuthService.verifyToken(token);

    // Attach user info to request
    (req as RequestWithUser).user = {
      id: payload.userId,
      email: payload.email || '',
      role: payload.role,
    };

    // Check if user has Technician role
    if (payload.role !== UserRole.TECHNICIAN) {
      throw createError('Access denied. Technician role required', 403);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Authentication failed', 401));
    }
  }
};

/**
 * Require Admin Role Middleware
 * Verifies JWT token and ensures user has Admin role
 * Returns 403 if user is not an Admin
 */
export const requireAdmin = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // First authenticate the user
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('No token provided', 401);
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const payload = AuthService.verifyToken(token);

    // Attach user info to request
    (req as RequestWithUser).user = {
      id: payload.userId,
      email: payload.email || '',
      role: payload.role,
    };

    // Check if user has Admin role
    if (payload.role !== UserRole.ADMIN) {
      throw createError('Access denied. Admin role required', 403);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Authentication failed', 401));
    }
  }
};

