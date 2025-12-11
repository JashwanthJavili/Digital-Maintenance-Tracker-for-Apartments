"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDatabaseError = exports.createValidationError = exports.createError = exports.notFoundHandler = exports.asyncHandler = exports.errorHandler = void 0;
const logger_1 = require("./logger");
/**
 * Check if error is a database error
 */
const isDatabaseError = (err) => {
    return (err.code !== undefined ||
        err.errno !== undefined ||
        err.sqlState !== undefined ||
        err.sqlMessage !== undefined ||
        err.name === 'SequelizeDatabaseError' ||
        err.name === 'SequelizeValidationError' ||
        err.name === 'SequelizeUniqueConstraintError');
};
/**
 * Check if error is a validation error
 */
const isValidationError = (err) => {
    return (err.name === 'ValidationError' ||
        err.name === 'SequelizeValidationError' ||
        Array.isArray(err.errors) ||
        err.statusCode === 400);
};
/**
 * Check if error is a JWT error
 */
const isJWTError = (err) => {
    return (err.name === 'JsonWebTokenError' ||
        err.name === 'TokenExpiredError' ||
        err.name === 'NotBeforeError');
};
/**
 * Handle database errors
 */
const handleDatabaseError = (err) => {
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
const handleValidationError = (err) => {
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
const handleJWTError = (err) => {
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
const formatErrorForLogging = (err, req) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
    const ip = req.ip || req.socket.remoteAddress;
    const userAgent = req.get('user-agent') || 'Unknown';
    const userId = req.user?.id || 'Anonymous';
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
const errorHandler = (err, req, res, _next) => {
    let statusCode = 500;
    let message = 'Internal Server Error';
    let errors;
    let isOperational = false;
    // Convert to CustomError if needed
    const customError = err;
    // Handle operational errors (errors we created)
    if (customError.isOperational && customError.statusCode) {
        statusCode = customError.statusCode;
        message = customError.message;
        isOperational = true;
    }
    // Handle database errors
    else if (isDatabaseError(err)) {
        const dbError = handleDatabaseError(err);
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
        (0, logger_1.logWarning)(formatErrorForLogging(customError, req));
    }
    else {
        // Programming errors are unexpected, log as error
        (0, logger_1.logError)(formatErrorForLogging(customError, req));
    }
    // Build error response
    const response = {
        success: false,
        message,
    };
    // Add error details based on environment
    if (process.env.NODE_ENV === 'development') {
        response.error = err.message;
        response.stack = err.stack;
        response.name = err.name;
        // Include database error details in development
        if (isDatabaseError(err)) {
            response.databaseError = {
                code: err.code,
                errno: err.errno,
                sqlState: err.sqlState,
                sqlMessage: err.sqlMessage,
            };
        }
    }
    else {
        // In production, only show generic message for 500 errors
        if (statusCode === 500) {
            response.error = 'Something went wrong. Please try again later';
        }
        else {
            response.error = message;
        }
    }
    // Add validation errors if present
    if (errors && errors.length > 0) {
        response.errors = errors;
    }
    // Send response
    res.status(statusCode).json(response);
};
exports.errorHandler = errorHandler;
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
const asyncHandler = (fn) => {
    return async (req, res, next) => {
        try {
            await Promise.resolve(fn(req, res, next));
        }
        catch (error) {
            next(error);
        }
    };
};
exports.asyncHandler = asyncHandler;
// Not found handler
const notFoundHandler = (req, _res, next) => {
    const error = new Error(`Route ${req.originalUrl} not found`);
    error.statusCode = 404;
    error.status = 'not_found';
    next(error);
};
exports.notFoundHandler = notFoundHandler;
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
const createError = (message, statusCode = 500) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    error.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error';
    error.isOperational = true;
    error.name = 'OperationalError';
    return error;
};
exports.createError = createError;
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
const createValidationError = (errors) => {
    const error = new Error('Validation failed');
    error.statusCode = 400;
    error.status = 'fail';
    error.isOperational = true;
    error.name = 'ValidationError';
    error.errors = errors;
    return error;
};
exports.createValidationError = createValidationError;
/**
 * Create a database error wrapper
 * Converts database errors to operational errors
 *
 * @param err - Database error
 * @param defaultMessage - Default message if error can't be parsed
 * @returns CustomError instance
 */
const createDatabaseError = (err, defaultMessage = 'Database operation failed') => {
    const error = new Error(defaultMessage);
    error.statusCode = 500;
    error.status = 'error';
    error.isOperational = true;
    error.name = 'DatabaseError';
    // Copy database-specific properties
    if ('code' in err)
        error.code = err.code;
    if ('errno' in err)
        error.errno = err.errno;
    if ('sqlState' in err)
        error.sqlState = err.sqlState;
    if ('sqlMessage' in err)
        error.sqlMessage = err.sqlMessage;
    return error;
};
exports.createDatabaseError = createDatabaseError;
//# sourceMappingURL=errorHandler.js.map