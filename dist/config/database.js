"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closePool = exports.executeQuery = exports.getConnection = exports.testConnection = void 0;
const promise_1 = __importDefault(require("mysql2/promise"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || '',
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
    waitForConnections: true,
    queueLimit: 0,
};
// Create connection pool
const pool = promise_1.default.createPool(dbConfig);
// Test database connection
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Database connected successfully');
        connection.release();
    }
    catch (error) {
        console.error('❌ Database connection failed:', error);
        throw error;
    }
};
exports.testConnection = testConnection;
// Get connection from pool
const getConnection = async () => {
    return await pool.getConnection();
};
exports.getConnection = getConnection;
// Execute query helper
const executeQuery = async (query, params) => {
    try {
        const [results] = await pool.execute(query, params);
        return results;
    }
    catch (error) {
        console.error('Query execution error:', error);
        throw error;
    }
};
exports.executeQuery = executeQuery;
// Close pool connection
const closePool = async () => {
    await pool.end();
};
exports.closePool = closePool;
exports.default = pool;
//# sourceMappingURL=database.js.map