import { Request, Response, NextFunction } from 'express';
import { RegisterRequest, LoginRequest } from '../types/auth';
import { createError } from './errorHandler';
import { UserRole } from '../types/models';
import { validators } from './validator';

/**
 * Validate register request
 */
export const validateRegister = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { name, email, password, role, contact_info } = req.body as RegisterRequest;
    const errors: string[] = [];

    // Validate name
    if (!validators.required('name', name)) {
      errors.push('Name is required');
    } else if (!validators.isString(name)) {
      errors.push('Name must be a string');
    } else if (!validators.minLength(name, 2)) {
      errors.push('Name must be at least 2 characters long');
    } else if (!validators.maxLength(name, 255)) {
      errors.push('Name must be less than 255 characters');
    }

    // Validate email
    if (!validators.required('email', email)) {
      errors.push('Email is required');
    } else if (!validators.isString(email)) {
      errors.push('Email must be a string');
    } else if (!validators.isEmail(email)) {
      errors.push('Email must be a valid email address');
    }

    // Validate password
    if (!validators.required('password', password)) {
      errors.push('Password is required');
    } else if (!validators.isString(password)) {
      errors.push('Password must be a string');
    } else if (!validators.minLength(password, 8)) {
      errors.push('Password must be at least 8 characters long');
    } else if (!validators.maxLength(password, 128)) {
      errors.push('Password must be less than 128 characters');
    }

    // Validate contact_info
    if (!validators.required('contact_info', contact_info)) {
      errors.push('Contact information is required');
    } else if (!validators.isString(contact_info)) {
      errors.push('Contact information must be a string');
    }

    // Validate role (optional)
    if (role !== undefined) {
      if (!Object.values(UserRole).includes(role)) {
        errors.push(`Role must be one of: ${Object.values(UserRole).join(', ')}`);
      }
    }

    if (errors.length > 0) {
      throw createError(`Validation failed: ${errors.join(', ')}`, 400);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Validation failed', 400));
    }
  }
};

/**
 * Validate login request
 */
export const validateLogin = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { email, password } = req.body as LoginRequest;
    const errors: string[] = [];

    // Validate email
    if (!validators.required('email', email)) {
      errors.push('Email is required');
    } else if (!validators.isString(email)) {
      errors.push('Email must be a string');
    } else if (!validators.isEmail(email)) {
      errors.push('Email must be a valid email address');
    }

    // Validate password
    if (!validators.required('password', password)) {
      errors.push('Password is required');
    } else if (!validators.isString(password)) {
      errors.push('Password must be a string');
    }

    if (errors.length > 0) {
      throw createError(`Validation failed: ${errors.join(', ')}`, 400);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Validation failed', 400));
    }
  }
};

