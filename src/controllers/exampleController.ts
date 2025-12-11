import { Request, Response, NextFunction } from 'express';
import { ExampleService } from '../services/exampleService';
import { createError } from '../middlewares/errorHandler';
import { ApiResponse, AsyncHandler } from '../types';

export class ExampleController {
  /**
   * Get all examples
   */
  static getAll: AsyncHandler = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const examples = await ExampleService.getAll();
      const response: ApiResponse = {
        success: true,
        message: 'Examples fetched successfully',
        data: examples,
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get example by ID
   */
  static getById: AsyncHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        throw createError('Invalid ID parameter', 400);
      }

      const example = await ExampleService.getById(id);
      if (!example) {
        throw createError('Example not found', 404);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Example fetched successfully',
        data: example,
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Create a new example
   */
  static create: AsyncHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, description } = req.body;

      if (!name || typeof name !== 'string') {
        throw createError('Name is required and must be a string', 400);
      }

      const example = await ExampleService.create({ name, description });
      const response: ApiResponse = {
        success: true,
        message: 'Example created successfully',
        data: example,
      };
      res.status(201).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Update an example
   */
  static update: AsyncHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        throw createError('Invalid ID parameter', 400);
      }

      const { name, description } = req.body;
      const example = await ExampleService.update(id, { name, description });

      if (!example) {
        throw createError('Example not found', 404);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Example updated successfully',
        data: example,
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Delete an example
   */
  static delete: AsyncHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        throw createError('Invalid ID parameter', 400);
      }

      const deleted = await ExampleService.delete(id);
      if (!deleted) {
        throw createError('Example not found', 404);
      }

      const response: ApiResponse = {
        success: true,
        message: 'Example deleted successfully',
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };
}

