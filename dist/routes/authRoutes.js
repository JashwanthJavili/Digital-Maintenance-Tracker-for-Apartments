"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const errorHandler_1 = require("../middlewares/errorHandler");
const auth_validator_1 = require("../middlewares/auth.validator");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const router = (0, express_1.Router)();
// Public routes
router.post('/register', auth_validator_1.validateRegister, (0, errorHandler_1.asyncHandler)(auth_controller_1.AuthController.register));
router.post('/login', auth_validator_1.validateLogin, (0, errorHandler_1.asyncHandler)(auth_controller_1.AuthController.login));
// Protected routes
router.get('/me', auth_middleware_1.authenticate, (0, errorHandler_1.asyncHandler)(auth_controller_1.AuthController.getMe));
exports.default = router;
//# sourceMappingURL=authRoutes.js.map