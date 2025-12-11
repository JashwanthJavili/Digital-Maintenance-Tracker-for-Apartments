"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExampleService = void 0;
const database_1 = require("../config/database");
const errorHandler_1 = require("../middlewares/errorHandler");
class ExampleService {
    /**
     * Get all examples
     */
    static async getAll() {
        try {
            const query = 'SELECT * FROM examples ORDER BY created_at DESC';
            const results = await (0, database_1.executeQuery)(query);
            return results;
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch examples', 500);
        }
    }
    /**
     * Get example by ID
     */
    static async getById(id) {
        try {
            const query = 'SELECT * FROM examples WHERE id = ?';
            const results = await (0, database_1.executeQuery)(query, [id]);
            return results.length > 0 ? results[0] : null;
        }
        catch (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch example', 500);
        }
    }
    /**
     * Create a new example
     */
    static async create(data) {
        try {
            const query = 'INSERT INTO examples (name, description) VALUES (?, ?)';
            const result = await (0, database_1.executeQuery)(query, [data.name, data.description || null]);
            const newExample = await this.getById(result.insertId);
            if (!newExample) {
                throw (0, errorHandler_1.createError)('Failed to create example', 500);
            }
            return newExample;
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to create example', 500);
        }
    }
    /**
     * Update an example
     */
    static async update(id, data) {
        try {
            const updateFields = [];
            const values = [];
            if (data.name !== undefined) {
                updateFields.push('name = ?');
                values.push(data.name);
            }
            if (data.description !== undefined) {
                updateFields.push('description = ?');
                values.push(data.description);
            }
            if (updateFields.length === 0) {
                return await this.getById(id);
            }
            values.push(id);
            const query = `UPDATE examples SET ${updateFields.join(', ')} WHERE id = ?`;
            await (0, database_1.executeQuery)(query, values);
            return await this.getById(id);
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to update example', 500);
        }
    }
    /**
     * Delete an example
     */
    static async delete(id) {
        try {
            const query = 'DELETE FROM examples WHERE id = ?';
            const result = await (0, database_1.executeQuery)(query, [id]);
            return result.affectedRows > 0;
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to delete example', 500);
        }
    }
}
exports.ExampleService = ExampleService;
//# sourceMappingURL=exampleService.js.map