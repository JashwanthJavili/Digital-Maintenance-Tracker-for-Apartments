"use strict";
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExampleController = void 0;
const exampleService_1 = require("../services/exampleService");
const errorHandler_1 = require("../middlewares/errorHandler");
class ExampleController {
}
exports.ExampleController = ExampleController;
_a = ExampleController;
/**
 * Get all examples
 */
ExampleController.getAll = async (_req, res, next) => {
    try {
        const examples = await exampleService_1.ExampleService.getAll();
        const response = {
            success: true,
            message: 'Examples fetched successfully',
            data: examples,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Get example by ID
 */
ExampleController.getById = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            throw (0, errorHandler_1.createError)('Invalid ID parameter', 400);
        }
        const example = await exampleService_1.ExampleService.getById(id);
        if (!example) {
            throw (0, errorHandler_1.createError)('Example not found', 404);
        }
        const response = {
            success: true,
            message: 'Example fetched successfully',
            data: example,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Create a new example
 */
ExampleController.create = async (req, res, next) => {
    try {
        const { name, description } = req.body;
        if (!name || typeof name !== 'string') {
            throw (0, errorHandler_1.createError)('Name is required and must be a string', 400);
        }
        const example = await exampleService_1.ExampleService.create({ name, description });
        const response = {
            success: true,
            message: 'Example created successfully',
            data: example,
        };
        res.status(201).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Update an example
 */
ExampleController.update = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            throw (0, errorHandler_1.createError)('Invalid ID parameter', 400);
        }
        const { name, description } = req.body;
        const example = await exampleService_1.ExampleService.update(id, { name, description });
        if (!example) {
            throw (0, errorHandler_1.createError)('Example not found', 404);
        }
        const response = {
            success: true,
            message: 'Example updated successfully',
            data: example,
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
/**
 * Delete an example
 */
ExampleController.delete = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            throw (0, errorHandler_1.createError)('Invalid ID parameter', 400);
        }
        const deleted = await exampleService_1.ExampleService.delete(id);
        if (!deleted) {
            throw (0, errorHandler_1.createError)('Example not found', 404);
        }
        const response = {
            success: true,
            message: 'Example deleted successfully',
        };
        res.status(200).json(response);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=exampleController.js.map