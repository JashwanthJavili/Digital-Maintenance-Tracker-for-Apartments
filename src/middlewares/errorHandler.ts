import { Request, Response, NextFunction } from 'express';
import { CustomError, ApiResponse, DatabaseError, ValidationError } from '../types';
import { logError, logWarning } from './logger';

/**
 * Check if error is a database error
 */
const isDatabaseError = (err: any): boolean => {
  return (
    err.code !== undefined ||
    err.errno !== undefined ||
    err.sqlState !== undefined ||
    err.sqlMessage !== undefined ||
    err.name === 'SequelizeDatabaseError' ||
    err.name === 'SequelizeValidationError' ||
    err.name === 'SequelizeUniqueConstraintError'
  );
};

/**
 * Check if error is a validation error
 */
const isValidationError = (err: any): boolean => {
  return (
    err.name === 'ValidationError' ||
    err.name === 'SequelizeValidationError' ||
    Array.isArray(err.errors) ||
    err.statusCode === 400
  );
};

/**
 * Check if error is a JWT error
 */
const isJWTError = (err: any): boolean => {
  return (
    err.name === 'JsonWebTokenError' ||
    err.name === 'TokenExpiredError' ||
    err.name === 'NotBeforeError'
  );
};

/**
 * Handle database errors
 */
const handleDatabaseError = (err: DatabaseError): { statusCode: number; message: string } => {
  // MySQL duplicate entry error
  if (err.code === 'ER_DUP_ENTRY') {
    const match = err.sqlMessage?.match(/Duplicate entry '(.+?)' for key '(.+?)'/);
    const field = match ? match[2] : 'field';
    return {
      statusCode: 409,
      message: `${field} already exists`,
    };
  }

  // MySQL foreign key constraint error
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return {
      statusCode: 400,
      message: 'Referenced record does not exist',
    };
  }

  // MySQL connection errors
  if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT') {
    return {
      statusCode: 503,
      message: 'Database connection failed. Please try again later',
    };
  }

  // Generic database error
  return {
    statusCode: 500,
    message: process.env.NODE_ENV === 'production'
      ? 'Database operation failed'
      : err.sqlMessage || err.message || 'Database error occurred',
  };
};

/**
 * Handle validation errors
 */
const handleValidationError = (err: CustomError): { statusCode: number; message: string; errors?: ValidationError[] } => {
  // If errors array exists (e.g., from express-validator)
  if (Array.isArray(err.errors)) {
    return {
      statusCode: 400,
      message: 'Validation failed',
      errors: err.errors,
    };
  }

  // Single validation error
  return {
    statusCode: 400,
    message: err.message || 'Validation failed',
  };
};

/**
 * Handle JWT errors
 */
const handleJWTError = (err: any): { statusCode: number; message: string } => {
  if (err.name === 'TokenExpiredError') {
    return {
      statusCode: 401,
      message: 'Token has expired. Please login again',
    };
  }

  if (err.name === 'JsonWebTokenError') {
    return {
      statusCode: 401,
      message: 'Invalid token. Please login again',
    };
  }

  return {
    statusCode: 401,
    message: 'Authentication failed',
  };
};

/**
 * Format error for logging
 */
const formatErrorForLogging = (err: CustomError, req: Request): string => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.socket.remoteAddress;
  const userAgent = req.get('user-agent') || 'Unknown';
  const userId = (req as any).user?.id || 'Anonymous';

  return `
[ERROR] ${timestamp}
Method: ${method}
URL: ${url}
IP: ${ip}
User ID: ${userId}
User Agent: ${userAgent}
Error: ${err.name || 'Error'}
Message: ${err.message}
Status Code: ${err.statusCode || 500}
Stack: ${err.stack || 'No stack trace'}
${err.code ? `Error Code: ${err.code}` : ''}
${err.sqlState ? `SQL State: ${err.sqlState}` : ''}
${err.sqlMessage ? `SQL Message: ${err.sqlMessage}` : ''}
  `.trim();
};

/**
 * Global error handling middleware
 * Catches all errors and sends appropriate JSON responses
 */
export const errorHandler = (
  err: CustomError | Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let errors: ValidationError[] | undefined;
  let isOperational = false;

  // Convert to CustomError if needed
  const customError = err as CustomError;

  // Handle operational errors (errors we created)
  if (customError.isOperational && customError.statusCode) {
    statusCode = customError.statusCode;
    message = customError.message;
    isOperational = true;
  }
  // Handle database errors
  else if (isDatabaseError(err)) {
    const dbError = handleDatabaseError(err as DatabaseError);
    statusCode = dbError.statusCode;
    message = dbError.message;
    isOperational = true;
  }
  // Handle validation errors
  else if (isValidationError(err)) {
    const validationError = handleValidationError(customError);
    statusCode = validationError.statusCode;
    message = validationError.message;
    errors = validationError.errors;
    isOperational = true;
  }
  // Handle JWT errors
  else if (isJWTError(err)) {
    const jwtError = handleJWTError(err);
    statusCode = jwtError.statusCode;
    message = jwtError.message;
    isOperational = true;
  }
  // Handle known HTTP errors
  else if (customError.statusCode) {
    statusCode = customError.statusCode;
    message = customError.message || message;
    isOperational = true;
  }
  // Handle programming errors (unknown errors)
  else {
    statusCode = 500;
    message = process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred'
      : err.message || 'Internal Server Error';
    isOperational = false;
  }

  // Log error with appropriate level
  if (isOperational) {
    // Operational errors are expected, log as warning
    logWarning(formatErrorForLogging(customError, req));
  } else {
    // Programming errors are unexpected, log as error
    logError(formatErrorForLogging(customError, req));
  }

  // Build error response
  const response: ApiResponse = {
    success: false,
    message,
  };

  // Add error details based on environment
  if (process.env.NODE_ENV === 'development') {
    response.error = err.message;
    (response as any).stack = err.stack;
    (response as any).name = err.name;
    
    // Include database error details in development
    if (isDatabaseError(err)) {
      (response as any).databaseError = {
        code: (err as DatabaseError).code,
        errno: (err as DatabaseError).errno,
        sqlState: (err as DatabaseError).sqlState,
        sqlMessage: (err as DatabaseError).sqlMessage,
      };
    }
  } else {
    // In production, only show generic message for 500 errors
    if (statusCode === 500) {
      response.error = 'Something went wrong. Please try again later';
    } else {
      response.error = message;
    }
  }

  // Add validation errors if present
  if (errors && errors.length > 0) {
    (response as any).errors = errors;
  }

  // Send response
  res.status(statusCode).json(response);
};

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
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
): ((req: Request, res: Response, next: NextFunction) => Promise<void>) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await Promise.resolve(fn(req, res, next));
    } catch (error) {
      next(error);
    }
  };
};

// Not found handler
export const notFoundHandler = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const error: CustomError = new Error(`Route ${req.originalUrl} not found`);
  error.statusCode = 404;
  error.status = 'not_found';
  next(error);
};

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
export const createError = (
  message: string,
  statusCode: number = 500
): CustomError => {
  const error: CustomError = new Error(message);
  error.statusCode = statusCode;
  error.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error';
  error.isOperational = true;
  error.name = 'OperationalError';
  return error;
};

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
export const createValidationError = (
  errors: ValidationError[]
): CustomError => {
  const error: CustomError = new Error('Validation failed');
  error.statusCode = 400;
  error.status = 'fail';
  error.isOperational = true;
  error.name = 'ValidationError';
  error.errors = errors;
  return error;
};

/**
 * Create a database error wrapper
 * Converts database errors to operational errors
 * 
 * @param err - Database error
 * @param defaultMessage - Default message if error can't be parsed
 * @returns CustomError instance
 */
export const createDatabaseError = (
  err: DatabaseError | Error,
  defaultMessage: string = 'Database operation failed'
): CustomError => {
  const error: CustomError = new Error(defaultMessage);
  error.statusCode = 500;
  error.status = 'error';
  error.isOperational = true;
  error.name = 'DatabaseError';
  
  // Copy database-specific properties
  if ('code' in err) error.code = err.code;
  if ('errno' in err) error.errno = err.errno;
  if ('sqlState' in err) error.sqlState = err.sqlState;
  if ('sqlMessage' in err) error.sqlMessage = err.sqlMessage;
  
  return error;
};

