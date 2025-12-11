import { executeQuery } from '../config/database';
import { User, UserCreateInput, UserUpdateInput, UserRole } from '../types/models';
import { createError } from '../middlewares/errorHandler';

export class UserModel {
  /**
   * Get all users
   */
  static async findAll(): Promise<User[]> {
    try {
      const query = 'SELECT id, name, email, role, contact_info, created_at FROM users ORDER BY created_at DESC';
      const results = await executeQuery<User[]>(query);
      return results;
    } catch (error) {
      throw createError('Failed to fetch users', 500);
    }
  }

  /**
   * Get user by ID
   */
  static async findById(id: number): Promise<User | null> {
    try {
      const query = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE id = ?';
      const results = await executeQuery<User[]>(query, [id]);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      throw createError('Failed to fetch user', 500);
    }
  }

  /**
   * Find user by email
   */
  static async findByEmail(email: string): Promise<User | null> {
    try {
      const query = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE email = ?';
      const results = await executeQuery<User[]>(query, [email]);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      // Fallback to contact_info search
      const fallbackQuery = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE contact_info LIKE ?';
      const results = await executeQuery<User[]>(fallbackQuery, [`%${email}%`]);
      return results.length > 0 ? results[0] : null;
    }
  }

  /**
   * Get users by role
   */
  static async findByRole(role: UserRole): Promise<User[]> {
    try {
      const query = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE role = ? ORDER BY created_at DESC';
      const results = await executeQuery<User[]>(query, [role]);
      return results;
    } catch (error) {
      throw createError('Failed to fetch users by role', 500);
    }
  }

  /**
   * Create a new user
   */
  static async create(data: UserCreateInput): Promise<User> {
    try {
      // Validate role
      if (!Object.values(UserRole).includes(data.role)) {
        throw createError('Invalid user role', 400);
      }

      const query = 'INSERT INTO users (name, role, contact_info) VALUES (?, ?, ?)';
      const result = await executeQuery<any>(query, [
        data.name,
        data.role,
        data.contact_info,
      ]);

      const newUser = await this.findById(result.insertId);
      if (!newUser) {
        throw createError('Failed to create user', 500);
      }
      return newUser;
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to create user', 500);
    }
  }

  /**
   * Update a user
   */
  static async update(id: number, data: UserUpdateInput): Promise<User | null> {
    try {
      const updateFields: string[] = [];
      const values: any[] = [];

      if (data.name !== undefined) {
        updateFields.push('name = ?');
        values.push(data.name);
      }
      if (data.role !== undefined) {
        if (!Object.values(UserRole).includes(data.role)) {
          throw createError('Invalid user role', 400);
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
      await executeQuery(query, values);

      return await this.findById(id);
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to update user', 500);
    }
  }

  /**
   * Delete a user
   */
  static async delete(id: number): Promise<boolean> {
    try {
      const query = 'DELETE FROM users WHERE id = ?';
      const result = await executeQuery<any>(query, [id]);
      return result.affectedRows > 0;
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to delete user', 500);
    }
  }

  /**
   * Check if user exists
   */
  static async exists(id: number): Promise<boolean> {
    try {
      const query = 'SELECT COUNT(*) as count FROM users WHERE id = ?';
      const result = await executeQuery<{ count: number }[]>(query, [id]);
      return result[0].count > 0;
    } catch (error) {
      return false;
    }
  }
}

