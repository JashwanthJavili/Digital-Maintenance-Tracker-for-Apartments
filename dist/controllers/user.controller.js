"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const User_model_1 = require("../models/User.model");
const errorHandler_1 = require("../middlewares/errorHandler");
const models_1 = require("../types/models");
class UserController {
}
exports.UserController = UserController;
_a = UserController;
/**
 * Get all technicians (Admin only)
 * GET /users/technicians
 */
UserController.getTechnicians = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        // Only admins can view technicians list
        if (user.role !== models_1.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Only admins can view technicians list', 403);
        }
        const technicians = await User_model_1.UserModel.findByRole(models_1.UserRole.TECHNICIAN);
        const response = {
            success: true,
            message: 'Technicians fetched successfully',
            data: technicians,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=user.controller.js.map