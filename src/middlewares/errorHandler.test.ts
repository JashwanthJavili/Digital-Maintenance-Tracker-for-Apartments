/**
 * Error Handler Test Examples
 * This file demonstrates how to use the error handling middleware
 */

import { Request, Response } from 'express';
import { createError, createValidationError, createDatabaseError } from './errorHandler';
import { DatabaseError, ValidationError } from '../types';

// Example 1: Using createError for operational errors
export const exampleOperationalError = () => {
  throw createError('User not found', 404);
};

// Example 2: Using createValidationError for validation errors
export const exampleValidationError = () => {
  const errors: ValidationError[] = [
    { field: 'email', message: 'Email is required', value: undefined },
    { field: 'password', message: 'Password must be at least 8 characters', value: '123' },
  ];
  throw createValidationError(errors);
};

// Example 3: Using createDatabaseError for database errors
export const exampleDatabaseError = () => {
  const dbError: DatabaseError = new Error('Duplicate entry');
  dbError.code = 'ER_DUP_ENTRY';
  dbError.sqlMessage = "Duplicate entry 'test@example.com' for key 'users.email'";
  throw createDatabaseError(dbError, 'Email already exists');
};

// Example 4: Using asyncHandler in routes
export const exampleAsyncHandler = async (_req: Request, res: Response) => {
  // This will automatically catch any errors and pass them to errorHandler
  const data = await someAsyncOperation();
  res.json({ success: true, data });
};

const someAsyncOperation = async () => {
  // Simulate async operation
  return Promise.resolve({ id: 1 });
};

