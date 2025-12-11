"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const database_1 = require("../config/database");
const models_1 = require("../types/models");
const errorHandler_1 = require("../middlewares/errorHandler");
class UserModel {
    /**
     * Get all users
     */
    static async findAll() {
        try {
            const query = 'SELECT id, name, email, role, contact_info, created_at FROM users ORDER BY created_at DESC';
            const results = await (0, database_1.executeQuery)(query);
            return results;
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch users', 500);
        }
    }
    /**
     * Get user by ID
     */
    static async findById(id) {
        try {
            const query = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE id = ?';
            const results = await (0, database_1.executeQuery)(query, [id]);
            return results.length > 0 ? results[0] : null;
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch user', 500);
        }
    }
    /**
     * Find user by email
     */
    static async findByEmail(email) {
        try {
            const query = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE email = ?';
            const results = await (0, database_1.executeQuery)(query, [email]);
            return results.length > 0 ? results[0] : null;
        }
        catch (error) {
            // Fallback to contact_info search
            const fallbackQuery = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE contact_info LIKE ?';
            const results = await (0, database_1.executeQuery)(fallbackQuery, [`%${email}%`]);
            return results.length > 0 ? results[0] : null;
        }
    }
    /**
     * Get users by role
     */
    static async findByRole(role) {
        try {
            const query = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE role = ? ORDER BY created_at DESC';
            const results = await (0, database_1.executeQuery)(query, [role]);
            return results;
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch users by role', 500);
        }
    }
    /**
     * Create a new user
     */
    static async create(data) {
        try {
            // Validate role
            if (!Object.values(models_1.UserRole).includes(data.role)) {
                throw (0, errorHandler_1.createError)('Invalid user role', 400);
            }
            const query = 'INSERT INTO users (name, role, contact_info) VALUES (?, ?, ?)';
            const result = await (0, database_1.executeQuery)(query, [
                data.name,
                data.role,
                data.contact_info,
            ]);
            const newUser = await this.findById(result.insertId);
            if (!newUser) {
                throw (0, errorHandler_1.createError)('Failed to create user', 500);
            }
            return newUser;
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to create user', 500);
        }
    }
    /**
     * Update a user
     */
    static async update(id, data) {
        try {
            const updateFields = [];
            const values = [];
            if (data.name !== undefined) {
                updateFields.push('name = ?');
                values.push(data.name);
            }
            if (data.role !== undefined) {
                if (!Object.values(models_1.UserRole).includes(data.role)) {
                    throw (0, errorHandler_1.createError)('Invalid user role', 400);
                }
                updateFields.push('role = ?');
                values.push(data.role);
            }
            if (data.contact_info !== undefined) {
                updateFields.push('contact_info = ?');
                values.push(data.contact_info);
            }
            if (updateFields.length === 0) {
                return await this.findById(id);
            }
            values.push(id);
            const query = `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`;
            await (0, database_1.executeQuery)(query, values);
            return await this.findById(id);
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to update user', 500);
        }
    }
    /**
     * Delete a user
     */
    static async delete(id) {
        try {
            const query = 'DELETE FROM users WHERE id = ?';
            const result = await (0, database_1.executeQuery)(query, [id]);
            return result.affectedRows > 0;
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to delete user', 500);
        }
    }
    /**
     * Check if user exists
     */
    static async exists(id) {
        try {
            const query = 'SELECT COUNT(*) as count FROM users WHERE id = ?';
            const result = await (0, database_1.executeQuery)(query, [id]);
            return result[0].count > 0;
        }
        catch (error) {
            return false;
        }
    }
}
exports.UserModel = UserModel;
//# sourceMappingURL=User.model.js.map