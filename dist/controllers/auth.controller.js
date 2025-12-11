"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const errorHandler_1 = require("../middlewares/errorHandler");
class AuthController {
}
exports.AuthController = AuthController;
_a = AuthController;
/**
 * Register a new user
 * POST /auth/register
 */
AuthController.register = async (req, res, next) => {
    try {
        const registerData = req.body;
        const { user, token } = await auth_service_1.AuthService.register(registerData);
        const response = {
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                name: user.name,
                role: user.role,
                contact_info: user.contact_info,
            },
        };
        res.status(201).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Login user
 * POST /auth/login
 */
AuthController.login = async (req, res, next) => {
    try {
        const loginData = req.body;
        const { user, token } = await auth_service_1.AuthService.login(loginData);
        const response = {
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                role: user.role,
                contact_info: user.contact_info,
            },
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Get current user profile
 * GET /auth/me
 */
AuthController.getMe = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw (0, errorHandler_1.createError)('User not authenticated', 401);
        }
        const response = {
            success: true,
            message: 'User profile retrieved successfully',
            data: user,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=auth.controller.js.map