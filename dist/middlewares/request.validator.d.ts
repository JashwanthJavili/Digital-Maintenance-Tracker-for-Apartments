import { Request, Response, NextFunction } from 'express';
import { RequestStatus } from '../types/models';
/**
 * Validate status transition
 */
export declare const validateStatusTransition: (requestId: number, newStatus: RequestStatus) => Promise<void>;
/**
 * Validate create request
 */
export declare const validateCreateRequest: (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Validate update status request
 */
export declare const validateUpdateStatus: (req: Request, _res: Response, next: NextFunction) => Promise<void>;
/**
 * Validate assign technician request
 */
export declare const validateAssignTechnician: (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Validate resident ID parameter
 */
export declare const validateResidentIdParam: (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Validate technician ID parameter
 */
export declare const validateTechnicianIdParam: (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Validate add feedback request
 */
export declare const validateAddFeedback: (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=request.validator.d.ts.map