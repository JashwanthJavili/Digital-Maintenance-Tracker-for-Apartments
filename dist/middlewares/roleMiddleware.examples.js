"use strict";
/**
 * Role Middleware Usage Examples
 * This file demonstrates how to use the role-based authorization middlewares
 */
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("./auth.middleware");
const errorHandler_1 = require("./errorHandler");
const router = (0, express_1.Router)();
// Example 1: Resident-only route
router.post('/resident/create-request', auth_middleware_1.requireResident, (0, errorHandler_1.asyncHandler)(async (_req, res) => {
    // User is guaranteed to be a Resident
    // ... your logic here
    res.json({ success: true, message: 'Request created' });
}));
// Example 2: Technician-only route
router.get('/technician/my-assignments', auth_middleware_1.requireTechnician, (0, errorHandler_1.asyncHandler)(async (_req, res) => {
    // User is guaranteed to be a Technician
    // ... your logic here
    res.json({ success: true, data: [] });
}));
// Example 3: Admin-only route
router.delete('/admin/users/:id', auth_middleware_1.requireAdmin, (0, errorHandler_1.asyncHandler)(async (_req, res) => {
    // User is guaranteed to be an Admin
    // ... your logic here
    res.json({ success: true, message: 'User deleted' });
}));
// Example 4: Combining with validation middleware
const request_validator_1 = require("./request.validator");
router.post('/resident/requests', auth_middleware_1.requireResident, request_validator_1.validateCreateRequest, (0, errorHandler_1.asyncHandler)(async (_req, res) => {
    // User is Resident, request is validated
    res.json({ success: true });
}));
exports.default = router;
//# sourceMappingURL=roleMiddleware.examples.js.map