import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../types/models';
/**
 * JWT Authentication Middleware
 * Verifies JWT token and attaches user to request
 */
export declare const authenticate: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
/**
 * Role-based authorization middleware
 * Checks if user has required role(s)
 */
export declare const authorize: (...allowedRoles: UserRole[]) => (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Optional authentication middleware
 * Attaches user if token is present, but doesn't fail if missing
 */
export declare const optionalAuth: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
/**
 * Require Resident Role Middleware
 * Verifies JWT token and ensures user has Resident role
 * Returns 403 if user is not a Resident
 */
export declare const requireResident: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
/**
 * Require Technician Role Middleware
 * Verifies JWT token and ensures user has Technician role
 * Returns 403 if user is not a Technician
 */
export declare const requireTechnician: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
/**
 * Require Admin Role Middleware
 * Verifies JWT token and ensures user has Admin role
 * Returns 403 if user is not an Admin
 */
export declare const requireAdmin: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.middleware.d.ts.map