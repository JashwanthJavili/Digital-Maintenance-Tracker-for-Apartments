"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logWarning = exports.logError = exports.logInfo = exports.logger = exports.prodLogger = exports.devLogger = void 0;
const morgan_1 = __importDefault(require("morgan"));
// Custom token for request ID
morgan_1.default.token('id', (req) => {
    return req.id || '-';
});
// Custom format
const logFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" - :response-time ms';
// Development logger
exports.devLogger = (0, morgan_1.default)('dev');
// Production logger
exports.prodLogger = (0, morgan_1.default)(logFormat, {
    skip: (_req, res) => {
        return res.statusCode < 400;
    },
});
// Combined logger
exports.logger = process.env.NODE_ENV === 'production' ? exports.prodLogger : exports.devLogger;
// Custom logger utility
const logInfo = (message, ...args) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`, ...args);
};
exports.logInfo = logInfo;
const logError = (message, error) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
};
exports.logError = logError;
const logWarning = (message, ...args) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, ...args);
};
exports.logWarning = logWarning;
exports.default = exports.logger;
//# sourceMappingURL=logger.js.map