"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsController = void 0;
const errorHandler_1 = require("../middlewares/errorHandler");
const models_1 = require("../types/models");
const Analytics_model_1 = require("../models/Analytics.model");
class AnalyticsController {
}
exports.AnalyticsController = AnalyticsController;
_a = AnalyticsController;
/**
 * Get technician performance analytics
 * GET /analytics/technicianPerformance
 */
AnalyticsController.getTechnicianPerformance = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        // Only admins can view analytics
        if (user.role !== models_1.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only admins can view analytics', 403);
        }
        const performance = await Analytics_model_1.AnalyticsModel.getTechnicianPerformance();
        const response = {
            success: true,
            message: 'Technician performance data fetched successfully',
            data: performance,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=analytics.controller.js.map