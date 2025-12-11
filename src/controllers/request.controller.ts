import { Request, Response, NextFunction } from 'express';
import { RequestModel } from '../models/Request.model';
import { RequestCreateInput, RequestStatus } from '../types/models';
import { ApiResponse, AsyncHandler, RequestWithUser } from '../types';
import { createError } from '../middlewares/errorHandler';
import { UserRole } from '../types/models';

export class RequestController {
  /**
   * Create a new maintenance request
   * POST /requests/create
   */
  static create: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }
      
      // Only residents can create requests (or admins on behalf of residents)
      if (user.role !== UserRole.RESIDENT && user.role !== UserRole.ADMIN) {
        throw createError('Only residents can create maintenance requests', 403);
      }

      const requestData: RequestCreateInput = {
        resident_id: req.body.resident_id,
        category: req.body.category,
        description: req.body.description,
        media: req.body.media || null,
        status: RequestStatus.NEW, // Always start as New
      };

      // If user is a resident, ensure they can only create requests for themselves
      if (user.role === UserRole.RESIDENT && requestData.resident_id !== user.id) {
        throw createError('Residents can only create requests for themselves', 403);
      }

      const newRequest = await RequestModel.create(requestData);

      const response: ApiResponse = {
        success: true,
        message: 'Maintenance request created successfully',
        data: newRequest,
      };

      res.status(201).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get requests by resident ID
   * GET /requests/byResident/:id
   */
  static getByResident: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const residentId = parseInt(req.params.id, 10);

      // Residents can only view their own requests
      // Admins and Technicians can view any resident's requests
      if (user.role === UserRole.RESIDENT && residentId !== user.id) {
        throw createError('You can only view your own requests', 403);
      }

      const requests = await RequestModel.findByResidentId(residentId);

      const response: ApiResponse = {
        success: true,
        message: 'Requests fetched successfully',
        data: requests,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get requests by technician ID
   * GET /requests/byTechnician/:id
   */
  static getByTechnician: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const technicianId = parseInt(req.params.id, 10);

      // Technicians can only view their own assigned requests
      // Admins can view any technician's requests
      if (user.role === UserRole.TECHNICIAN && technicianId !== user.id) {
        throw createError('You can only view your own assigned requests', 403);
      }

      const requests = await RequestModel.findByTechnicianId(technicianId);

      const response: ApiResponse = {
        success: true,
        message: 'Requests fetched successfully',
        data: requests,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Update request status
   * PUT /requests/updateStatus
   */
  static updateStatus: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const { request_id, status } = req.body;

      // Only technicians and admins can update status
      if (user.role !== UserRole.TECHNICIAN && user.role !== UserRole.ADMIN) {
        throw createError('Only technicians and admins can update request status', 403);
      }

      // Get current request to check ownership
      const currentRequest = await RequestModel.findById(request_id);
      if (!currentRequest) {
        throw createError('Request not found', 404);
      }

      // Technicians can only update their own assigned requests
      if (
        user.role === UserRole.TECHNICIAN &&
        currentRequest.technician_id !== user.id
      ) {
        throw createError('You can only update requests assigned to you', 403);
      }

      // Status transition validation is done in middleware
      const updatedRequest = await RequestModel.updateStatus(request_id, status);

      if (!updatedRequest) {
        throw createError('Failed to update request status', 500);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Request status updated successfully',
        data: updatedRequest,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Assign technician to request
   * PUT /requests/assignTechnician
   */
  static assignTechnician: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const { request_id, technician_id } = req.body;

      // Only admins can assign technicians
      if (user.role !== UserRole.ADMIN) {
        throw createError('Only admins can assign technicians to requests', 403);
      }

      // Verify request exists
      const currentRequest = await RequestModel.findById(request_id);
      if (!currentRequest) {
        throw createError('Request not found', 404);
      }

      // Verify request is in New status (can only assign to unassigned requests)
      if (currentRequest.status !== RequestStatus.NEW) {
        throw createError(
          `Cannot assign technician. Request status must be "New". Current status: ${currentRequest.status}`,
          400
        );
      }

      // Assign technician (this will also update status to Assigned)
      const updatedRequest = await RequestModel.assignToTechnician(
        request_id,
        technician_id
      );

      if (!updatedRequest) {
        throw createError('Failed to assign technician', 500);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Technician assigned successfully',
        data: updatedRequest,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get all requests (Admin only)
   * GET /requests/all
   */
  static getAll: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      // Only admins can view all requests
      if (user.role !== UserRole.ADMIN) {
        throw createError('Only admins can view all requests', 403);
      }

      const requests = await RequestModel.findAll();

      const response: ApiResponse = {
        success: true,
        message: 'All requests fetched successfully',
        data: requests,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Get requests by status (Admin only)
   * GET /requests/byStatus/:status
   */
  static getByStatus: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const status = req.params.status as RequestStatus;

      // Only admins can filter by status
      if (user.role !== UserRole.ADMIN) {
        throw createError('Only admins can filter requests by status', 403);
      }

      // Validate status
      if (!Object.values(RequestStatus).includes(status)) {
        throw createError(`Invalid status: ${status}`, 400);
      }

      const requests = await RequestModel.findByStatus(status);

      const response: ApiResponse = {
        success: true,
        message: `Requests with status "${status}" fetched successfully`,
        data: requests,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * Add feedback to a request (Resident only, for their own requests)
   * PUT /requests/addFeedback
   */
  static addFeedback: AsyncHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = (req as RequestWithUser).user;
      if (!user) {
        throw createError('User not authenticated', 401);
      }

      const { request_id, rating, comment } = req.body;

      // Verify request exists
      const currentRequest = await RequestModel.findById(request_id);
      if (!currentRequest) {
        throw createError('Request not found', 404);
      }

      // Only residents can add feedback
      if (user.role !== UserRole.RESIDENT) {
        throw createError('Only residents can add feedback to requests', 403);
      }

      // Residents can only add feedback to their own requests
      if (currentRequest.resident_id !== user.id) {
        throw createError('You can only add feedback to your own requests', 403);
      }

      // Verify request is resolved (feedback can only be added to resolved requests)
      if (currentRequest.status !== RequestStatus.RESOLVED) {
        throw createError(
          `Feedback can only be added to resolved requests. Current status: ${currentRequest.status}`,
          400
        );
      }

      // Validate rating range (1-5) - already validated in middleware, but double-check
      const ratingNum = Number(rating);
      if (ratingNum < 1 || ratingNum > 5) {
        throw createError('Rating must be between 1 and 5', 400);
      }

      // Update request with feedback
      const updatedRequest = await RequestModel.update(request_id, {
        feedback_rating: ratingNum,
        feedback_comment: comment || null,
      });

      if (!updatedRequest) {
        throw createError('Failed to add feedback', 500);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Feedback added successfully',
        data: updatedRequest,
      };

      res.status(200).json(response);
    } catch (error: any) {
      next(error);
    }
  };
}

