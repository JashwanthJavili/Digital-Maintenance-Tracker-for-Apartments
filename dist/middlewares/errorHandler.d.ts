import { Request, Response, NextFunction } from 'express';
import { CustomError, DatabaseError, ValidationError } from '../types';
/**
 * Global error handling middleware
 * Catches all errors and sends appropriate JSON responses
 */
export declare const errorHandler: (err: CustomError | Error, req: Request, res: Response, _next: NextFunction) => void;
/**
 * Async error wrapper
 * Wraps async route handlers to automatically catch and forward errors
 *
 * @example
 * router.get('/route', asyncHandler(async (req, res) => {
 *   const data = await someAsyncOperation();
 *   res.json(data);
 * }));
 */
export declare const asyncHandler: (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) => ((req: Request, res: Response, next: NextFunction) => Promise<void>);
export declare const notFoundHandler: (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Create a custom operational error
 * Use this for expected errors that should be handled gracefully
 *
 * @param message - Error message
 * @param statusCode - HTTP status code (default: 500)
 * @returns CustomError instance
 *
 * @example
 * throw createError('User not found', 404);
 */
export declare const createError: (message: string, statusCode?: number) => CustomError;
/**
 * Create a validation error with field-specific messages
 *
 * @param errors - Array of validation errors
 * @returns CustomError instance with validation details
 *
 * @example
 * throw createValidationError([
 *   { field: 'email', message: 'Email is required' },
 *   { field: 'password', message: 'Password must be at least 8 characters' }
 * ]);
 */
export declare const createValidationError: (errors: ValidationError[]) => CustomError;
/**
 * Create a database error wrapper
 * Converts database errors to operational errors
 *
 * @param err - Database error
 * @param defaultMessage - Default message if error can't be parsed
 * @returns CustomError instance
 */
export declare const createDatabaseError: (err: DatabaseError | Error, defaultMessage?: string) => CustomError;
//# sourceMappingURL=errorHandler.d.ts.map