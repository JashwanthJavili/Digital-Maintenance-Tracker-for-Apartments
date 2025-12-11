"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAdmin = exports.requireTechnician = exports.requireResident = exports.optionalAuth = exports.authorize = exports.authenticate = void 0;
const auth_service_1 = require("../services/auth.service");
const errorHandler_1 = require("./errorHandler");
const models_1 = require("../types/models");
/**
 * JWT Authentication Middleware
 * Verifies JWT token and attaches user to request
 */
const authenticate = async (req, _res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw (0, errorHandler_1.createError)('No token provided', 401);
        }
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix
        // Verify token
        const payload = auth_service_1.AuthService.verifyToken(token);
        // Attach user info to request
        req.user = {
            id: payload.userId,
            email: payload.email || '',
            role: payload.role,
        };
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Authentication failed', 401));
        }
    }
};
exports.authenticate = authenticate;
/**
 * Role-based authorization middleware
 * Checks if user has required role(s)
 */
const authorize = (...allowedRoles) => {
    return (req, _res, next) => {
        try {
            const user = req.user;
            if (!user) {
                throw (0, errorHandler_1.createError)('User not authenticated', 401);
            }
            if (!user.role || !allowedRoles.includes(user.role)) {
                throw (0, errorHandler_1.createError)('Insufficient permissions', 403);
            }
            next();
        }
        catch (error) {
            if (error.statusCode) {
                next(error);
            }
            else {
                next((0, errorHandler_1.createError)('Authorization failed', 403));
            }
        }
    };
};
exports.authorize = authorize;
/**
 * Optional authentication middleware
 * Attaches user if token is present, but doesn't fail if missing
 */
const optionalAuth = async (req, _res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            const payload = auth_service_1.AuthService.verifyToken(token);
            req.user = {
                id: payload.userId,
                email: payload.email || '',
                role: payload.role,
            };
        }
        next();
    }
    catch (error) {
        // Ignore errors for optional auth
        next();
    }
};
exports.optionalAuth = optionalAuth;
/**
 * Require Resident Role Middleware
 * Verifies JWT token and ensures user has Resident role
 * Returns 403 if user is not a Resident
 */
const requireResident = async (req, _res, next) => {
    try {
        // First authenticate the user
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw (0, errorHandler_1.createError)('No token provided', 401);
        }
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix
        // Verify token
        const payload = auth_service_1.AuthService.verifyToken(token);
        // Attach user info to request
        req.user = {
            id: payload.userId,
            email: payload.email || '',
            role: payload.role,
        };
        // Check if user has Resident role
        if (payload.role !== models_1.UserRole.RESIDENT) {
            throw (0, errorHandler_1.createError)('Access denied. Resident role required', 403);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Authentication failed', 401));
        }
    }
};
exports.requireResident = requireResident;
/**
 * Require Technician Role Middleware
 * Verifies JWT token and ensures user has Technician role
 * Returns 403 if user is not a Technician
 */
const requireTechnician = async (req, _res, next) => {
    try {
        // First authenticate the user
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw (0, errorHandler_1.createError)('No token provided', 401);
        }
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix
        // Verify token
        const payload = auth_service_1.AuthService.verifyToken(token);
        // Attach user info to request
        req.user = {
            id: payload.userId,
            email: payload.email || '',
            role: payload.role,
        };
        // Check if user has Technician role
        if (payload.role !== models_1.UserRole.TECHNICIAN) {
            throw (0, errorHandler_1.createError)('Access denied. Technician role required', 403);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Authentication failed', 401));
        }
    }
};
exports.requireTechnician = requireTechnician;
/**
 * Require Admin Role Middleware
 * Verifies JWT token and ensures user has Admin role
 * Returns 403 if user is not an Admin
 */
const requireAdmin = async (req, _res, next) => {
    try {
        // First authenticate the user
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw (0, errorHandler_1.createError)('No token provided', 401);
        }
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix
        // Verify token
        const payload = auth_service_1.AuthService.verifyToken(token);
        // Attach user info to request
        req.user = {
            id: payload.userId,
            email: payload.email || '',
            role: payload.role,
        };
        // Check if user has Admin role
        if (payload.role !== models_1.UserRole.ADMIN) {
            throw (0, errorHandler_1.createError)('Access denied. Admin role required', 403);
        }
        next();
    }
    catch (error) {
        if (error.statusCode) {
            next(error);
        }
        else {
            next((0, errorHandler_1.createError)('Authentication failed', 401));
        }
    }
};
exports.requireAdmin = requireAdmin;
//# sourceMappingURL=auth.middleware.js.map