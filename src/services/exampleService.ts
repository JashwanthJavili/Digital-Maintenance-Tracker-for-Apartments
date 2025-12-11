import { executeQuery } from '../config/database';
import { createError } from '../middlewares/errorHandler';

export interface ExampleData {
  id?: number;
  name: string;
  description?: string;
  created_at?: Date;
}

export class ExampleService {
  /**
   * Get all examples
   */
  static async getAll(): Promise<ExampleData[]> {
    try {
      const query = 'SELECT * FROM examples ORDER BY created_at DESC';
      const results = await executeQuery<ExampleData[]>(query);
      return results;
    } catch (error) {
      throw createError('Failed to fetch examples', 500);
    }
  }

  /**
   * Get example by ID
   */
  static async getById(id: number): Promise<ExampleData | null> {
    try {
      const query = 'SELECT * FROM examples WHERE id = ?';
      const results = await executeQuery<ExampleData[]>(query, [id]);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      throw createError('Failed to fetch example', 500);
    }
  }

  /**
   * Create a new example
   */
  static async create(data: Omit<ExampleData, 'id' | 'created_at'>): Promise<ExampleData> {
    try {
      const query = 'INSERT INTO examples (name, description) VALUES (?, ?)';
      const result = await executeQuery<any>(query, [data.name, data.description || null]);
      
      const newExample = await this.getById(result.insertId);
      if (!newExample) {
        throw createError('Failed to create example', 500);
      }
      return newExample;
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to create example', 500);
    }
  }

  /**
   * Update an example
   */
  static async update(id: number, data: Partial<ExampleData>): Promise<ExampleData | null> {
    try {
      const updateFields: string[] = [];
      const values: any[] = [];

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
      await executeQuery(query, values);

      return await this.getById(id);
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to update example', 500);
    }
  }

  /**
   * Delete an example
   */
  static async delete(id: number): Promise<boolean> {
    try {
      const query = 'DELETE FROM examples WHERE id = ?';
      const result = await executeQuery<any>(query, [id]);
      return result.affectedRows > 0;
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to delete example', 500);
    }
  }
}

