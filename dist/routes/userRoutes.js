"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const errorHandler_1 = require("../middlewares/errorHandler");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const models_1 = require("../types/models");
const router = (0, express_1.Router)();
// All user routes require authentication
router.use(auth_middleware_1.authenticate);
// Get technicians - Admins only
router.get('/technicians', (0, auth_middleware_1.authorize)(models_1.UserRole.ADMIN), (0, errorHandler_1.asyncHandler)(user_controller_1.UserController.getTechnicians));
exports.default = router;
//# sourceMappingURL=userRoutes.js.map