"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const exampleRoutes_1 = __importDefault(require("./exampleRoutes"));
const authRoutes_1 = __importDefault(require("./authRoutes"));
const requestRoutes_1 = __importDefault(require("./requestRoutes"));
const userRoutes_1 = __importDefault(require("./userRoutes"));
const analyticsRoutes_1 = __importDefault(require("./analyticsRoutes"));
const router = (0, express_1.Router)();
// Health check route
router.get('/health', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
    });
});
// API routes
router.use('/api/examples', exampleRoutes_1.default);
router.use('/auth', authRoutes_1.default);
router.use('/requests', requestRoutes_1.default);
router.use('/users', userRoutes_1.default);
router.use('/analytics', analyticsRoutes_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map