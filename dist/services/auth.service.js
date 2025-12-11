"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("../config/database");
const models_1 = require("../types/models");
const errorHandler_1 = require("../middlewares/errorHandler");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
class AuthService {
    /**
     * Hash password using bcrypt
     */
    static async hashPassword(password) {
        try {
            const salt = await bcrypt_1.default.genSalt(BCRYPT_SALT_ROUNDS);
            return await bcrypt_1.default.hash(password, salt);
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to hash password', 500);
        }
    }
    /**
     * Compare password with hash
     */
    static async comparePassword(password, hash) {
        try {
            return await bcrypt_1.default.compare(password, hash);
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to compare password', 500);
        }
    }
    /**
     * Generate JWT token
     */
    static generateToken(payload) {
        try {
            return jsonwebtoken_1.default.sign(payload, JWT_SECRET, {
                expiresIn: JWT_EXPIRES_IN,
            });
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to generate token', 500);
        }
    }
    /**
     * Verify JWT token
     */
    static verifyToken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, JWT_SECRET);
        }
        catch (error) {
            if (error.name === 'TokenExpiredError') {
                throw (0, errorHandler_1.createError)('Token has expired', 401);
            }
            if (error.name === 'JsonWebTokenError') {
                throw (0, errorHandler_1.createError)('Invalid token', 401);
            }
            throw (0, errorHandler_1.createError)('Token verification failed', 401);
        }
    }
    /**
     * Find user by email (exact match)
     */
    static async findByEmailExact(email) {
        try {
            const query = 'SELECT * FROM users WHERE email = ?';
            const results = await (0, database_1.executeQuery)(query, [email]);
            return results.length > 0 ? results[0] : null;
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to find user', 500);
        }
    }
    /**
     * Register a new user
     */
    static async register(data) {
        try {
            // Check if user already exists
            const existingUser = await this.findByEmailExact(data.email);
            if (existingUser) {
                throw (0, errorHandler_1.createError)('User with this email already exists', 409);
            }
            // Hash password
            const hashedPassword = await this.hashPassword(data.password);
            // Default role to Resident if not provided
            const role = data.role || models_1.UserRole.RESIDENT;
            // Validate role
            if (!Object.values(models_1.UserRole).includes(role)) {
                throw (0, errorHandler_1.createError)('Invalid user role', 400);
            }
            // Create user
            const query = `
        INSERT INTO users (name, role, contact_info, password, email)
        VALUES (?, ?, ?, ?, ?)
      `;
            const result = await (0, database_1.executeQuery)(query, [
                data.name,
                role,
                data.contact_info,
                hashedPassword,
                data.email,
            ]);
            // Get created user (without password)
            const userQuery = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE id = ?';
            const userResults = await (0, database_1.executeQuery)(userQuery, [result.insertId]);
            if (userResults.length === 0) {
                throw (0, errorHandler_1.createError)('Failed to create user', 500);
            }
            const user = userResults[0];
            // Generate token
            const token = this.generateToken({
                userId: user.id,
                role: user.role,
                email: data.email,
            });
            return { user, token };
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Registration failed', 500);
        }
    }
    /**
     * Login user
     */
    static async login(data) {
        try {
            // Find user by email
            const user = await this.findByEmailExact(data.email);
            if (!user) {
                throw (0, errorHandler_1.createError)('Invalid email or password', 401);
            }
            // Check if password exists
            if (!user.password) {
                throw (0, errorHandler_1.createError)('Invalid email or password', 401);
            }
            // Verify password
            const isPasswordValid = await this.comparePassword(data.password, user.password);
            if (!isPasswordValid) {
                throw (0, errorHandler_1.createError)('Invalid email or password', 401);
            }
            // Generate token
            const token = this.generateToken({
                userId: user.id,
                role: user.role,
                email: data.email,
            });
            // Return user without password
            const { password, ...userWithoutPassword } = user;
            return { user: userWithoutPassword, token };
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Login failed', 500);
        }
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map