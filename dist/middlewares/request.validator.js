"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAddFeedback = exports.validateTechnicianIdParam = exports.validateResidentIdParam = exports.validateAssignTechnician = exports.validateUpdateStatus = exports.validateCreateRequest = exports.validateStatusTransition = void 0;
const models_1 = require("../types/models");
const errorHandler_1 = require("./errorHandler");
const validator_1 = require("./validator");
const Request_model_1 = require("../models/Request.model");
/**
 * Status flow validation
 * New → Assigned → In-Progress → Resolved
 */
const STATUS_FLOW = {
    [models_1.RequestStatus.NEW]: [models_1.RequestStatus.ASSIGNED],
    [models_1.RequestStatus.ASSIGNED]: [models_1.RequestStatus.IN_PROGRESS],
    [models_1.RequestStatus.IN_PROGRESS]: [models_1.RequestStatus.RESOLVED],
    [models_1.RequestStatus.RESOLVED]: [], // Final state, no transitions allowed
};
/**
 * Validate status transition
 */
const validateStatusTransition = async (requestId, newStatus) => {
    const currentRequest = await Request_model_1.RequestModel.findById(requestId);
    if (!currentRequest) {
        throw (0, errorHandler_1.createError)('Request not found', 404);
    }
    const currentStatus = currentRequest.status;
    const allowedTransitions = STATUS_FLOW[currentStatus];
    // Check if transition is allowed
    if (!allowedTransitions.includes(newStatus)) {
        const allowedStatuses = allowedTransitions.length > 0
            ? allowedTransitions.join(', ')
            : 'none (request is already resolved)';
        throw (0, errorHandler_1.createError)(`Invalid status transition. Current status: ${currentStatus}. Allowed transitions: ${allowedStatuses}`, 400);
    }
};
exports.validateStatusTransition = validateStatusTransition;
/**
 * Validate create request
 */
const validateCreateRequest = (req, _res, next) => {
    try {
        const { resident_id, category, description, media, status } = req.body;
        const errors = [];
        // Validate resident_id
        if (resident_id === undefined || resident_id === null) {
            errors.push('Resident ID is required');
        }
        else if (!Number.isInteger(Number(resident_id)) || Number(resident_id) <= 0) {
            errors.push('Resident ID must be a positive integer');
        }
        // Validate category
        if (!validator_1.validators.required('category', category)) {
            errors.push('Category is required');
        }
        else if (!validator_1.validators.isString(category)) {
            errors.push('Category must be a string');
        }
        else if (!validator_1.validators.minLength(category, 2)) {
            errors.push('Category must be at least 2 characters long');
        }
        else if (!validator_1.validators.maxLength(category, 255)) {
            errors.push('Category must be less than 255 characters');
        }
        // Validate description
        if (!validator_1.validators.required('description', description)) {
            errors.push('Description is required');
        }
        else if (!validator_1.validators.isString(description)) {
            errors.push('Description must be a string');
        }
        else if (!validator_1.validators.minLength(description, 10)) {
            errors.push('Description must be at least 10 characters long');
        }
        // Validate media (optional)
        if (media !== undefined && media !== null) {
            if (!validator_1.validators.isString(media)) {
                errors.push('Media must be a string');
            }
        }
        // Validate status (optional, defaults to New)
        if (status !== undefined && status !== null) {
            if (!Object.values(models_1.RequestStatus).includes(status)) {
                errors.push(`Status must be one of: ${Object.values(models_1.RequestStatus).join(', ')}`);
            }
            else if (status !== models_1.RequestStatus.NEW) {
                errors.push('New requests must have status "New"');
            }
        }
        if (errors.length > 0) {
            throw (0, errorHandler_1.createError)(`Validation failed: ${errors.join(', ')}`, 400);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Validation failed', 400));
        }
    }
};
exports.validateCreateRequest = validateCreateRequest;
/**
 * Validate update status request
 */
const validateUpdateStatus = async (req, _res, next) => {
    try {
        const { request_id, status } = req.body;
        const errors = [];
        // Validate request_id
        if (request_id === undefined || request_id === null) {
            errors.push('Request ID is required');
        }
        else if (!Number.isInteger(Number(request_id)) || Number(request_id) <= 0) {
            errors.push('Request ID must be a positive integer');
        }
        // Validate status
        if (!validator_1.validators.required('status', status)) {
            errors.push('Status is required');
        }
        else if (!Object.values(models_1.RequestStatus).includes(status)) {
            errors.push(`Status must be one of: ${Object.values(models_1.RequestStatus).join(', ')}`);
        }
        if (errors.length > 0) {
            throw (0, errorHandler_1.createError)(`Validation failed: ${errors.join(', ')}`, 400);
        }
        // Validate status transition
        await (0, exports.validateStatusTransition)(Number(request_id), status);
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Validation failed', 400));
        }
    }
};
exports.validateUpdateStatus = validateUpdateStatus;
/**
 * Validate assign technician request
 */
const validateAssignTechnician = (req, _res, next) => {
    try {
        const { request_id, technician_id } = req.body;
        const errors = [];
        // Validate request_id
        if (request_id === undefined || request_id === null) {
            errors.push('Request ID is required');
        }
        else if (!Number.isInteger(Number(request_id)) || Number(request_id) <= 0) {
            errors.push('Request ID must be a positive integer');
        }
        // Validate technician_id
        if (technician_id === undefined || technician_id === null) {
            errors.push('Technician ID is required');
        }
        else if (!Number.isInteger(Number(technician_id)) || Number(technician_id) <= 0) {
            errors.push('Technician ID must be a positive integer');
        }
        if (errors.length > 0) {
            throw (0, errorHandler_1.createError)(`Validation failed: ${errors.join(', ')}`, 400);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Validation failed', 400));
        }
    }
};
exports.validateAssignTechnician = validateAssignTechnician;
/**
 * Validate resident ID parameter
 */
const validateResidentIdParam = (req, _res, next) => {
    try {
        const { id } = req.params;
        const residentId = parseInt(id, 10);
        if (isNaN(residentId) || residentId <= 0) {
            throw (0, errorHandler_1.createError)('Invalid resident ID parameter', 400);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Invalid parameter', 400));
        }
    }
};
exports.validateResidentIdParam = validateResidentIdParam;
/**
 * Validate technician ID parameter
 */
const validateTechnicianIdParam = (req, _res, next) => {
    try {
        const { id } = req.params;
        const technicianId = parseInt(id, 10);
        if (isNaN(technicianId) || technicianId <= 0) {
            throw (0, errorHandler_1.createError)('Invalid technician ID parameter', 400);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Invalid parameter', 400));
        }
    }
};
exports.validateTechnicianIdParam = validateTechnicianIdParam;
/**
 * Validate add feedback request
 */
const validateAddFeedback = (req, _res, next) => {
    try {
        const { request_id, rating, comment } = req.body;
        const errors = [];
        // Validate request_id
        if (request_id === undefined || request_id === null) {
            errors.push('Request ID is required');
        }
        else if (!Number.isInteger(Number(request_id)) || Number(request_id) <= 0) {
            errors.push('Request ID must be a positive integer');
        }
        // Validate rating (required, must be between 1 and 5)
        if (rating === undefined || rating === null) {
            errors.push('Rating is required');
        }
        else if (!Number.isInteger(Number(rating))) {
            errors.push('Rating must be an integer');
        }
        else {
            const ratingNum = Number(rating);
            if (ratingNum < 1 || ratingNum > 5) {
                errors.push('Rating must be between 1 and 5');
            }
        }
        // Validate comment (optional, but if provided must be a string)
        if (comment !== undefined && comment !== null) {
            if (!validator_1.validators.isString(comment)) {
                errors.push('Comment must be a string');
            }
            else if (comment.length > 1000) {
                errors.push('Comment must not exceed 1000 characters');
            }
        }
        if (errors.length > 0) {
            throw (0, errorHandler_1.createError)(`Validation failed: ${errors.join(', ')}`, 400);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Validation failed', 400));
        }
    }
};
exports.validateAddFeedback = validateAddFeedback;
//# sourceMappingURL=request.validator.js.map