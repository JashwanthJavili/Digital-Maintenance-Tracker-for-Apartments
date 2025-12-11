"use strict";
/**
 * Error Handler Test Examples
 * This file demonstrates how to use the error handling middleware
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.exampleAsyncHandler = exports.exampleDatabaseError = exports.exampleValidationError = exports.exampleOperationalError = void 0;
const errorHandler_1 = require("./errorHandler");
// Example 1: Using createError for operational errors
const exampleOperationalError = () => {
    throw (0, errorHandler_1.createError)('User not found', 404);
};
exports.exampleOperationalError = exampleOperationalError;
// Example 2: Using createValidationError for validation errors
const exampleValidationError = () => {
    const errors = [
        { field: 'email', message: 'Email is required', value: undefined },
        { field: 'password', message: 'Password must be at least 8 characters', value: '123' },
    ];
    throw (0, errorHandler_1.createValidationError)(errors);
};
exports.exampleValidationError = exampleValidationError;
// Example 3: Using createDatabaseError for database errors
const exampleDatabaseError = () => {
    const dbError = new Error('Duplicate entry');
    dbError.code = 'ER_DUP_ENTRY';
    dbError.sqlMessage = "Duplicate entry 'test@example.com' for key 'users.email'";
    throw (0, errorHandler_1.createDatabaseError)(dbError, 'Email already exists');
};
exports.exampleDatabaseError = exampleDatabaseError;
// Example 4: Using asyncHandler in routes
const exampleAsyncHandler = async (_req, res) => {
    // This will automatically catch any errors and pass them to errorHandler
    const data = await someAsyncOperation();
    res.json({ success: true, data });
};
exports.exampleAsyncHandler = exampleAsyncHandler;
const someAsyncOperation = async () => {
    // Simulate async operation
    return Promise.resolve({ id: 1 });
};
//# sourceMappingURL=errorHandler.test.js.map