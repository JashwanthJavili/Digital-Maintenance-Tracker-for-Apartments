"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const request_controller_1 = require("../controllers/request.controller");
const errorHandler_1 = require("../middlewares/errorHandler");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const models_1 = require("../types/models");
const request_validator_1 = require("../middlewares/request.validator");
const router = (0, express_1.Router)();
// All request routes require authentication
router.use(auth_middleware_1.authenticate);
// Create request - Residents and Admins
router.post('/create', (0, auth_middleware_1.authorize)(models_1.UserRole.RESIDENT, models_1.UserRole.ADMIN), request_validator_1.validateCreateRequest, (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.create));
// Get requests by resident - All authenticated users (with role-based filtering)
router.get('/byResident/:id', request_validator_1.validateResidentIdParam, (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.getByResident));
// Get requests by technician - Technicians and Admins
router.get('/byTechnician/:id', (0, auth_middleware_1.authorize)(models_1.UserRole.TECHNICIAN, models_1.UserRole.ADMIN), request_validator_1.validateTechnicianIdParam, (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.getByTechnician));
// Update request status - Technicians and Admins
router.put('/updateStatus', (0, auth_middleware_1.authorize)(models_1.UserRole.TECHNICIAN, models_1.UserRole.ADMIN), request_validator_1.validateUpdateStatus, (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.updateStatus));
// Assign technician - Admins only
router.put('/assignTechnician', (0, auth_middleware_1.authorize)(models_1.UserRole.ADMIN), request_validator_1.validateAssignTechnician, (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.assignTechnician));
// Get all requests - Admins only
router.get('/all', (0, auth_middleware_1.authorize)(models_1.UserRole.ADMIN), (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.getAll));
// Get requests by status - Admins only
router.get('/byStatus/:status', (0, auth_middleware_1.authorize)(models_1.UserRole.ADMIN), (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.getByStatus));
// Add feedback - Residents only (for their own requests)
router.put('/addFeedback', (0, auth_middleware_1.authorize)(models_1.UserRole.RESIDENT), request_validator_1.validateAddFeedback, (0, errorHandler_1.asyncHandler)(request_controller_1.RequestController.addFeedback));
exports.default = router;
//# sourceMappingURL=requestRoutes.js.map