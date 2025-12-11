import { Router } from 'express';
import { ExampleController } from '../controllers/exampleController';
import { asyncHandler } from '../middlewares/errorHandler';

const router = Router();

// Example routes
router.get('/', asyncHandler(ExampleController.getAll));
router.get('/:id', asyncHandler(ExampleController.getById));
router.post('/', asyncHandler(ExampleController.create));
router.put('/:id', asyncHandler(ExampleController.update));
router.delete('/:id', asyncHandler(ExampleController.delete));

export default router;

