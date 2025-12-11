"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestController = void 0;
const Request_model_1 = require("../models/Request.model");
const models_1 = require("../types/models");
const errorHandler_1 = require("../middlewares/errorHandler");
const models_2 = require("../types/models");
class RequestController {
}
exports.RequestController = RequestController;
_a = RequestController;
/**
 * Create a new maintenance request
 * POST /requests/create
 */
RequestController.create = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        // Only residents can create requests (or admins on behalf of residents)
        if (user.role !== models_2.UserRole.RESIDENT && user.role !== models_2.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only residents can create maintenance requests', 403);
        }
        const requestData = {
            resident_id: req.body.resident_id,
            category: req.body.category,
            description: req.body.description,
            media: req.body.media || null,
            status: models_1.RequestStatus.NEW, // Always start as New
        };
        // If user is a resident, ensure they can only create requests for themselves
        if (user.role === models_2.UserRole.RESIDENT && requestData.resident_id !== user.id) {
            throw (0, errorHandler_1.createError)('Residents can only create requests for themselves', 403);
        }
        const newRequest = await Request_model_1.RequestModel.create(requestData);
        const response = {
            success: true,
            message: 'Maintenance request created successfully',
            data: newRequest,
        };
        res.status(201).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Get requests by resident ID
 * GET /requests/byResident/:id
 */
RequestController.getByResident = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const residentId = parseInt(req.params.id, 10);
        // Residents can only view their own requests
        // Admins and Technicians can view any resident's requests
        if (user.role === models_2.UserRole.RESIDENT && residentId !== user.id) {
            throw (0, errorHandler_1.createError)('You can only view your own requests', 403);
        }
        const requests = await Request_model_1.RequestModel.findByResidentId(residentId);
        const response = {
            success: true,
            message: 'Requests fetched successfully',
            data: requests,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Get requests by technician ID
 * GET /requests/byTechnician/:id
 */
RequestController.getByTechnician = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const technicianId = parseInt(req.params.id, 10);
        // Technicians can only view their own assigned requests
        // Admins can view any technician's requests
        if (user.role === models_2.UserRole.TECHNICIAN && technicianId !== user.id) {
            throw (0, errorHandler_1.createError)('You can only view your own assigned requests', 403);
        }
        const requests = await Request_model_1.RequestModel.findByTechnicianId(technicianId);
        const response = {
            success: true,
            message: 'Requests fetched successfully',
            data: requests,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Update request status
 * PUT /requests/updateStatus
 */
RequestController.updateStatus = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const { request_id, status } = req.body;
        // Only technicians and admins can update status
        if (user.role !== models_2.UserRole.TECHNICIAN && user.role !== models_2.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only technicians and admins can update request status', 403);
        }
        // Get current request to check ownership
        const currentRequest = await Request_model_1.RequestModel.findById(request_id);
        if (!currentRequest) {
            throw (0, errorHandler_1.createError)('Request not found', 404);
        }
        // Technicians can only update their own assigned requests
        if (user.role === models_2.UserRole.TECHNICIAN &&
            currentRequest.technician_id !== user.id) {
            throw (0, errorHandler_1.createError)('You can only update requests assigned to you', 403);
        }
        // Status transition validation is done in middleware
        const updatedRequest = await Request_model_1.RequestModel.updateStatus(request_id, status);
        if (!updatedRequest) {
            throw (0, errorHandler_1.createError)('Failed to update request status', 500);
        }
        const response = {
            success: true,
            message: 'Request status updated successfully',
            data: updatedRequest,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Assign technician to request
 * PUT /requests/assignTechnician
 */
RequestController.assignTechnician = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const { request_id, technician_id } = req.body;
        // Only admins can assign technicians
        if (user.role !== models_2.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only admins can assign technicians to requests', 403);
        }
        // Verify request exists
        const currentRequest = await Request_model_1.RequestModel.findById(request_id);
        if (!currentRequest) {
            throw (0, errorHandler_1.createError)('Request not found', 404);
        }
        // Verify request is in New status (can only assign to unassigned requests)
        if (currentRequest.status !== models_1.RequestStatus.NEW) {
            throw (0, errorHandler_1.createError)(`Cannot assign technician. Request status must be "New". Current status: ${currentRequest.status}`, 400);
        }
        // Assign technician (this will also update status to Assigned)
        const updatedRequest = await Request_model_1.RequestModel.assignToTechnician(request_id, technician_id);
        if (!updatedRequest) {
            throw (0, errorHandler_1.createError)('Failed to assign technician', 500);
        }
        const response = {
            success: true,
            message: 'Technician assigned successfully',
            data: updatedRequest,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Get all requests (Admin only)
 * GET /requests/all
 */
RequestController.getAll = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        // Only admins can view all requests
        if (user.role !== models_2.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only admins can view all requests', 403);
        }
        const requests = await Request_model_1.RequestModel.findAll();
        const response = {
            success: true,
            message: 'All requests fetched successfully',
            data: requests,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Get requests by status (Admin only)
 * GET /requests/byStatus/:status
 */
RequestController.getByStatus = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const status = req.params.status;
        // Only admins can filter by status
        if (user.role !== models_2.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only admins can filter requests by status', 403);
        }
        // Validate status
        if (!Object.values(models_1.RequestStatus).includes(status)) {
            throw (0, errorHandler_1.createError)(`Invalid status: ${status}`, 400);
        }
        const requests = await Request_model_1.RequestModel.findByStatus(status);
        const response = {
            success: true,
            message: `Requests with status "${status}" fetched successfully`,
            data: requests,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Add feedback to a request (Resident only, for their own requests)
 * PUT /requests/addFeedback
 */
RequestController.addFeedback = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const { request_id, rating, comment } = req.body;
        // Verify request exists
        const currentRequest = await Request_model_1.RequestModel.findById(request_id);
        if (!currentRequest) {
            throw (0, errorHandler_1.createError)('Request not found', 404);
        }
        // Only residents can add feedback
        if (user.role !== models_2.UserRole.RESIDENT) {
            throw (0, errorHandler_1.createError)('Only residents can add feedback to requests', 403);
        }
        // Residents can only add feedback to their own requests
        if (currentRequest.resident_id !== user.id) {
            throw (0, errorHandler_1.createError)('You can only add feedback to your own requests', 403);
        }
        // Verify request is resolved (feedback can only be added to resolved requests)
        if (currentRequest.status !== models_1.RequestStatus.RESOLVED) {
            throw (0, errorHandler_1.createError)(`Feedback can only be added to resolved requests. Current status: ${currentRequest.status}`, 400);
        }
        // Validate rating range (1-5) - already validated in middleware, but double-check
        const ratingNum = Number(rating);
        if (ratingNum < 1 || ratingNum > 5) {
            throw (0, errorHandler_1.createError)('Rating must be between 1 and 5', 400);
        }
        // Update request with feedback
        const updatedRequest = await Request_model_1.RequestModel.update(request_id, {
            feedback_rating: ratingNum,
            feedback_comment: comment || null,
        });
        if (!updatedRequest) {
            throw (0, errorHandler_1.createError)('Failed to add feedback', 500);
        }
        const response = {
            success: true,
            message: 'Feedback added successfully',
            data: updatedRequest,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=request.controller.js.map