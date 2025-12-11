import { Request, Response, NextFunction } from 'express';
import { createError } from './errorHandler';

/**
 * Validation middleware factory
 * Creates a middleware function that validates request body against a schema
 */
export const validate = (schema: {
  body?: (data: any) => { isValid: boolean; errors?: string[] };
  params?: (data: any) => { isValid: boolean; errors?: string[] };
  query?: (data: any) => { isValid: boolean; errors?: string[] };
}) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const errors: string[] = [];

    // Validate body
    if (schema.body) {
      const bodyValidation = schema.body(req.body);
      if (!bodyValidation.isValid && bodyValidation.errors) {
        errors.push(...bodyValidation.errors);
      }
    }

    // Validate params
    if (schema.params) {
      const paramsValidation = schema.params(req.params);
      if (!paramsValidation.isValid && paramsValidation.errors) {
        errors.push(...paramsValidation.errors);
      }
    }

    // Validate query
    if (schema.query) {
      const queryValidation = schema.query(req.query);
      if (!queryValidation.isValid && queryValidation.errors) {
        errors.push(...queryValidation.errors);
      }
    }

    if (errors.length > 0) {
      throw createError(`Validation failed: ${errors.join(', ')}`, 400);
    }

    next();
  };
};

/**
 * Common validation helpers
 */
export const validators = {
  required: (_field: string, value: any): boolean => {
    return value !== undefined && value !== null && value !== '';
  },

  isString: (value: any): boolean => {
    return typeof value === 'string';
  },

  isNumber: (value: any): boolean => {
    return typeof value === 'number' && !isNaN(value);
  },

  isEmail: (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  },

  minLength: (value: string, min: number): boolean => {
    return value.length >= min;
  },

  maxLength: (value: string, max: number): boolean => {
    return value.length <= max;
  },
};

