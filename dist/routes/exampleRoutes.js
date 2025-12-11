"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const exampleController_1 = require("../controllers/exampleController");
const errorHandler_1 = require("../middlewares/errorHandler");
const router = (0, express_1.Router)();
// Example routes
router.get('/', (0, errorHandler_1.asyncHandler)(exampleController_1.ExampleController.getAll));
router.get('/:id', (0, errorHandler_1.asyncHandler)(exampleController_1.ExampleController.getById));
router.post('/', (0, errorHandler_1.asyncHandler)(exampleController_1.ExampleController.create));
router.put('/:id', (0, errorHandler_1.asyncHandler)(exampleController_1.ExampleController.update));
router.delete('/:id', (0, errorHandler_1.asyncHandler)(exampleController_1.ExampleController.delete));
exports.default = router;
//# sourceMappingURL=exampleRoutes.js.map