"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const dotenv_1 = __importDefault(require("dotenv"));
const routes_1 = __importDefault(require("./routes"));
const errorHandler_1 = require("./middlewares/errorHandler");
const logger_1 = require("./middlewares/logger");
const database_1 = require("./config/database");
const logger_2 = require("./middlewares/logger");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
// Security middleware
app.use((0, helmet_1.default)());
// CORS configuration
const corsOptions = {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
    optionsSuccessStatus: 200,
};
app.use((0, cors_1.default)(corsOptions));
// Compression middleware
app.use((0, compression_1.default)());
// Rate limiting
const limiter = (0, express_rate_limit_1.default)({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10), // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);
// Body parsing middleware
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Logging middleware
app.use(logger_1.logger);
// Request ID middleware (optional)
app.use((req, _res, next) => {
    req.id = Math.random().toString(36).substring(7);
    next();
});
// Routes
app.use('/', routes_1.default);
// 404 handler
app.use(errorHandler_1.notFoundHandler);
// Error handler (must be last)
app.use(errorHandler_1.errorHandler);
// Start server
const startServer = async () => {
    try {
        // Test database connection
        await (0, database_1.testConnection)();
        // Start listening
        const server = app.listen(PORT, () => {
            (0, logger_2.logInfo)(`🚀 Server running on port ${PORT} in ${NODE_ENV} mode`);
            (0, logger_2.logInfo)(`📍 Health check: http://localhost:${PORT}/health`);
        });
        // Handle server errors
        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                (0, logger_2.logError)(`Port ${PORT} is already in use. Please kill the process using this port or change PORT in .env`);
                (0, logger_2.logError)(`To find and kill the process: netstat -ano | findstr :${PORT}`);
                (0, logger_2.logError)(`Then kill it: taskkill /PID <PID> /F`);
            }
            else {
                (0, logger_2.logError)('Server error:', error);
            }
            process.exit(1);
        });
    }
    catch (error) {
        (0, logger_2.logError)('Failed to start server:', error);
        process.exit(1);
    }
};
// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    (0, logger_2.logError)('UNHANDLED REJECTION! Shutting down...', err);
    process.exit(1);
});
// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    (0, logger_2.logError)('UNCAUGHT EXCEPTION! Shutting down...', err);
    process.exit(1);
});
// Graceful shutdown
process.on('SIGTERM', () => {
    (0, logger_2.logInfo)('SIGTERM received. Shutting down gracefully...');
    process.exit(0);
});
process.on('SIGINT', () => {
    (0, logger_2.logInfo)('SIGINT received. Shutting down gracefully...');
    process.exit(0);
});
// Start the server
startServer();
exports.default = app;
//# sourceMappingURL=server.js.map