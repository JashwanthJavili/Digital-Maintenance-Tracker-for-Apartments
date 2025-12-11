import { Request, Response, NextFunction } from 'express';
import { RequestStatus } from '../types/models';
import { createError } from './errorHandler';
import { validators } from './validator';
import { RequestModel } from '../models/Request.model';

/**
 * Status flow validation
 * New → Assigned → In-Progress → Resolved
 */
const STATUS_FLOW: Record<RequestStatus, RequestStatus[]> = {
  [RequestStatus.NEW]: [RequestStatus.ASSIGNED],
  [RequestStatus.ASSIGNED]: [RequestStatus.IN_PROGRESS],
  [RequestStatus.IN_PROGRESS]: [RequestStatus.RESOLVED],
  [RequestStatus.RESOLVED]: [], // Final state, no transitions allowed
};

/**
 * Validate status transition
 */
export const validateStatusTransition = async (
  requestId: number,
  newStatus: RequestStatus
): Promise<void> => {
  const currentRequest = await RequestModel.findById(requestId);
  
  if (!currentRequest) {
    throw createError('Request not found', 404);
  }

  const currentStatus = currentRequest.status;
  const allowedTransitions = STATUS_FLOW[currentStatus];

  // Check if transition is allowed
  if (!allowedTransitions.includes(newStatus)) {
    const allowedStatuses = allowedTransitions.length > 0 
      ? allowedTransitions.join(', ') 
      : 'none (request is already resolved)';
    throw createError(
      `Invalid status transition. Current status: ${currentStatus}. Allowed transitions: ${allowedStatuses}`,
      400
    );
  }
};

/**
 * Validate create request
 */
export const validateCreateRequest = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { resident_id, category, description, media, status } = req.body;
    const errors: string[] = [];

    // Validate resident_id
    if (resident_id === undefined || resident_id === null) {
      errors.push('Resident ID is required');
    } else if (!Number.isInteger(Number(resident_id)) || Number(resident_id) <= 0) {
      errors.push('Resident ID must be a positive integer');
    }

    // Validate category
    if (!validators.required('category', category)) {
      errors.push('Category is required');
    } else if (!validators.isString(category)) {
      errors.push('Category must be a string');
    } else if (!validators.minLength(category, 2)) {
      errors.push('Category must be at least 2 characters long');
    } else if (!validators.maxLength(category, 255)) {
      errors.push('Category must be less than 255 characters');
    }

    // Validate description
    if (!validators.required('description', description)) {
      errors.push('Description is required');
    } else if (!validators.isString(description)) {
      errors.push('Description must be a string');
    } else if (!validators.minLength(description, 10)) {
      errors.push('Description must be at least 10 characters long');
    }

    // Validate media (optional)
    if (media !== undefined && media !== null) {
      if (!validators.isString(media)) {
        errors.push('Media must be a string');
      }
    }

    // Validate status (optional, defaults to New)
    if (status !== undefined && status !== null) {
      if (!Object.values(RequestStatus).includes(status)) {
        errors.push(`Status must be one of: ${Object.values(RequestStatus).join(', ')}`);
      } else if (status !== RequestStatus.NEW) {
        errors.push('New requests must have status "New"');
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
 * Validate update status request
 */
export const validateUpdateStatus = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { request_id, status } = req.body;
    const errors: string[] = [];

    // Validate request_id
    if (request_id === undefined || request_id === null) {
      errors.push('Request ID is required');
    } else if (!Number.isInteger(Number(request_id)) || Number(request_id) <= 0) {
      errors.push('Request ID must be a positive integer');
    }

    // Validate status
    if (!validators.required('status', status)) {
      errors.push('Status is required');
    } else if (!Object.values(RequestStatus).includes(status)) {
      errors.push(`Status must be one of: ${Object.values(RequestStatus).join(', ')}`);
    }

    if (errors.length > 0) {
      throw createError(`Validation failed: ${errors.join(', ')}`, 400);
    }

    // Validate status transition
    await validateStatusTransition(Number(request_id), status);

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
 * Validate assign technician request
 */
export const validateAssignTechnician = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { request_id, technician_id } = req.body;
    const errors: string[] = [];

    // Validate request_id
    if (request_id === undefined || request_id === null) {
      errors.push('Request ID is required');
    } else if (!Number.isInteger(Number(request_id)) || Number(request_id) <= 0) {
      errors.push('Request ID must be a positive integer');
    }

    // Validate technician_id
    if (technician_id === undefined || technician_id === null) {
      errors.push('Technician ID is required');
    } else if (!Number.isInteger(Number(technician_id)) || Number(technician_id) <= 0) {
      errors.push('Technician ID must be a positive integer');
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
 * Validate resident ID parameter
 */
export const validateResidentIdParam = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    const residentId = parseInt(id, 10);

    if (isNaN(residentId) || residentId <= 0) {
      throw createError('Invalid resident ID parameter', 400);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Invalid parameter', 400));
    }
  }
};

/**
 * Validate technician ID parameter
 */
export const validateTechnicianIdParam = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    const technicianId = parseInt(id, 10);

    if (isNaN(technicianId) || technicianId <= 0) {
      throw createError('Invalid technician ID parameter', 400);
    }

    next();
  } catch (error: any) {
    if (error.statusCode) {
      next(error);
    } else {
      next(createError('Invalid parameter', 400));
    }
  }
};

/**
 * Validate add feedback request
 */
export const validateAddFeedback = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const { request_id, rating, comment } = req.body;
    const errors: string[] = [];

    // Validate request_id
    if (request_id === undefined || request_id === null) {
      errors.push('Request ID is required');
    } else if (!Number.isInteger(Number(request_id)) || Number(request_id) <= 0) {
      errors.push('Request ID must be a positive integer');
    }

    // Validate rating (required, must be between 1 and 5)
    if (rating === undefined || rating === null) {
      errors.push('Rating is required');
    } else if (!Number.isInteger(Number(rating))) {
      errors.push('Rating must be an integer');
    } else {
      const ratingNum = Number(rating);
      if (ratingNum < 1 || ratingNum > 5) {
        errors.push('Rating must be between 1 and 5');
      }
    }

    // Validate comment (optional, but if provided must be a string)
    if (comment !== undefined && comment !== null) {
      if (!validators.isString(comment)) {
        errors.push('Comment must be a string');
      } else if (comment.length > 1000) {
        errors.push('Comment must not exceed 1000 characters');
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

