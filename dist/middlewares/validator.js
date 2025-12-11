"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validators = exports.validate = void 0;
const errorHandler_1 = require("./errorHandler");
/**
 * Validation middleware factory
 * Creates a middleware function that validates request body against a schema
 */
const validate = (schema) => {
    return (req, _res, next) => {
        const errors = [];
        // Validate body
        if (schema.body) {
            const bodyValidation = schema.body(req.body);
            if (!bodyValidation.isValid && bodyValidation.errors) {
                errors.push(...bodyValidation.errors);
            }
        }
        // Validate params
        if (schema.params) {
            const paramsValidation = schema.params(req.params);
            if (!paramsValidation.isValid && paramsValidation.errors) {
                errors.push(...paramsValidation.errors);
            }
        }
        // Validate query
        if (schema.query) {
            const queryValidation = schema.query(req.query);
            if (!queryValidation.isValid && queryValidation.errors) {
                errors.push(...queryValidation.errors);
            }
        }
        if (errors.length > 0) {
            throw (0, errorHandler_1.createError)(`Validation failed: ${errors.join(', ')}`, 400);
        }
        next();
    };
};
exports.validate = validate;
/**
 * Common validation helpers
 */
exports.validators = {
    required: (_field, value) => {
        return value !== undefined && value !== null && value !== '';
    },
    isString: (value) => {
        return typeof value === 'string';
    },
    isNumber: (value) => {
        return typeof value === 'number' && !isNaN(value);
    },
    isEmail: (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
    },
    minLength: (value, min) => {
        return value.length >= min;
    },
    maxLength: (value, max) => {
        return value.length <= max;
    },
};
//# sourceMappingURL=validator.js.map