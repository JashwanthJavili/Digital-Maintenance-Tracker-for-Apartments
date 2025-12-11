"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLogin = exports.validateRegister = void 0;
const errorHandler_1 = require("./errorHandler");
const models_1 = require("../types/models");
const validator_1 = require("./validator");
/**
 * Validate register request
 */
const validateRegister = (req, _res, next) => {
    try {
        const { name, email, password, role, contact_info } = req.body;
        const errors = [];
        // Validate name
        if (!validator_1.validators.required('name', name)) {
            errors.push('Name is required');
        }
        else if (!validator_1.validators.isString(name)) {
            errors.push('Name must be a string');
        }
        else if (!validator_1.validators.minLength(name, 2)) {
            errors.push('Name must be at least 2 characters long');
        }
        else if (!validator_1.validators.maxLength(name, 255)) {
            errors.push('Name must be less than 255 characters');
        }
        // Validate email
        if (!validator_1.validators.required('email', email)) {
            errors.push('Email is required');
        }
        else if (!validator_1.validators.isString(email)) {
            errors.push('Email must be a string');
        }
        else if (!validator_1.validators.isEmail(email)) {
            errors.push('Email must be a valid email address');
        }
        // Validate password
        if (!validator_1.validators.required('password', password)) {
            errors.push('Password is required');
        }
        else if (!validator_1.validators.isString(password)) {
            errors.push('Password must be a string');
        }
        else if (!validator_1.validators.minLength(password, 8)) {
            errors.push('Password must be at least 8 characters long');
        }
        else if (!validator_1.validators.maxLength(password, 128)) {
            errors.push('Password must be less than 128 characters');
        }
        // Validate contact_info
        if (!validator_1.validators.required('contact_info', contact_info)) {
            errors.push('Contact information is required');
        }
        else if (!validator_1.validators.isString(contact_info)) {
            errors.push('Contact information must be a string');
        }
        // Validate role (optional)
        if (role !== undefined) {
            if (!Object.values(models_1.UserRole).includes(role)) {
                errors.push(`Role must be one of: ${Object.values(models_1.UserRole).join(', ')}`);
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
exports.validateRegister = validateRegister;
/**
 * Validate login request
 */
const validateLogin = (req, _res, next) => {
    try {
        const { email, password } = req.body;
        const errors = [];
        // Validate email
        if (!validator_1.validators.required('email', email)) {
            errors.push('Email is required');
        }
        else if (!validator_1.validators.isString(email)) {
            errors.push('Email must be a string');
        }
        else if (!validator_1.validators.isEmail(email)) {
            errors.push('Email must be a valid email address');
        }
        // Validate password
        if (!validator_1.validators.required('password', password)) {
            errors.push('Password is required');
        }
        else if (!validator_1.validators.isString(password)) {
            errors.push('Password must be a string');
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
exports.validateLogin = validateLogin;
//# sourceMappingURL=auth.validator.js.map