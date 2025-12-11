"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_controller_1 = require("../controllers/analytics.controller");
const errorHandler_1 = require("../middlewares/errorHandler");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const models_1 = require("../types/models");
const router = (0, express_1.Router)();
// All analytics routes require authentication
router.use(auth_middleware_1.authenticate);
// Get technician performance - Admins only
router.get('/technicianPerformance', (0, auth_middleware_1.authorize)(models_1.UserRole.ADMIN), (0, errorHandler_1.asyncHandler)(analytics_controller_1.AnalyticsController.getTechnicianPerformance));
exports.default = router;
//# sourceMappingURL=analyticsRoutes.js.map