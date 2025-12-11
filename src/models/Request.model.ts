import { executeQuery } from '../config/database';
import {
  Request,
  RequestCreateInput,
  RequestUpdateInput,
  RequestStatus,
  RequestWithUsers,
} from '../types/models';
import { createError } from '../middlewares/errorHandler';

export class RequestModel {
  /**
   * Get all requests
   */
  static async findAll(): Promise<Request[]> {
    try {
      const query = 'SELECT * FROM requests ORDER BY created_at DESC';
      const results = await executeQuery<Request[]>(query);
      return results;
    } catch (error) {
      throw createError('Failed to fetch requests', 500);
    }
  }

  /**
   * Get request by ID
   */
  static async findById(id: number): Promise<Request | null> {
    try {
      const query = 'SELECT * FROM requests WHERE id = ?';
      const results = await executeQuery<Request[]>(query, [id]);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      throw createError('Failed to fetch request', 500);
    }
  }

  /**
   * Get request by ID with user details
   */
  static async findByIdWithUsers(id: number): Promise<RequestWithUsers | null> {
    try {
      const query = `
        SELECT 
          r.*,
          res.id as resident_id,
          res.name as resident_name,
          res.email as resident_email,
          res.role as resident_role,
          res.contact_info as resident_contact_info,
          res.created_at as resident_created_at,
          tech.id as technician_id_full,
          tech.name as technician_name,
          tech.email as technician_email,
          tech.role as technician_role,
          tech.contact_info as technician_contact_info,
          tech.created_at as technician_created_at
        FROM requests r
        LEFT JOIN users res ON r.resident_id = res.id
        LEFT JOIN users tech ON r.technician_id = tech.id
        WHERE r.id = ?
      `;
      const results = await executeQuery<any[]>(query, [id]);
      
      if (results.length === 0) return null;

      const row = results[0];
      return {
        id: row.id,
        resident_id: row.resident_id,
        technician_id: row.technician_id,
        category: row.category,
        description: row.description,
        media: row.media,
        status: row.status,
        feedback_rating: row.feedback_rating,
        feedback_comment: row.feedback_comment || null,
        created_at: row.created_at,
        resident: row.resident_id
          ? {
              id: row.resident_id,
              name: row.resident_name,
              email: row.resident_email,
              role: row.resident_role,
              contact_info: row.resident_contact_info,
              created_at: row.resident_created_at,
            }
          : undefined,
        technician: row.technician_id && row.technician_id_full
          ? {
              id: row.technician_id_full,
              name: row.technician_name,
              email: row.technician_email,
              role: row.technician_role,
              contact_info: row.technician_contact_info,
              created_at: row.technician_created_at,
            }
          : null,
      };
    } catch (error) {
      throw createError('Failed to fetch request with users', 500);
    }
  }

  /**
   * Get requests by resident ID
   */
  static async findByResidentId(residentId: number): Promise<Request[]> {
    try {
      const query = 'SELECT * FROM requests WHERE resident_id = ? ORDER BY created_at DESC';
      const results = await executeQuery<Request[]>(query, [residentId]);
      return results;
    } catch (error) {
      throw createError('Failed to fetch requests by resident', 500);
    }
  }

  /**
   * Get requests by technician ID
   */
  static async findByTechnicianId(technicianId: number): Promise<Request[]> {
    try {
      const query =
        'SELECT * FROM requests WHERE technician_id = ? ORDER BY created_at DESC';
      const results = await executeQuery<Request[]>(query, [technicianId]);
      return results;
    } catch (error) {
      throw createError('Failed to fetch requests by technician', 500);
    }
  }

  /**
   * Get requests by status
   */
  static async findByStatus(status: RequestStatus): Promise<Request[]> {
    try {
      const query = 'SELECT * FROM requests WHERE status = ? ORDER BY created_at DESC';
      const results = await executeQuery<Request[]>(query, [status]);
      return results;
    } catch (error) {
      throw createError('Failed to fetch requests by status', 500);
    }
  }

  /**
   * Create a new request
   */
  static async create(data: RequestCreateInput): Promise<Request> {
    try {
      // Validate status
      if (data.status && !Object.values(RequestStatus).includes(data.status)) {
        throw createError('Invalid request status', 400);
      }

      // Validate feedback rating (1-5)
      if (
        data.feedback_rating !== undefined &&
        data.feedback_rating !== null &&
        (data.feedback_rating < 1 || data.feedback_rating > 5)
      ) {
        throw createError('Feedback rating must be between 1 and 5', 400);
      }

      const query = `
        INSERT INTO requests (resident_id, technician_id, category, description, media, status, feedback_rating, feedback_comment)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const result = await executeQuery<any>(query, [
        data.resident_id,
        data.technician_id || null,
        data.category,
        data.description,
        data.media || null,
        data.status || RequestStatus.NEW,
        data.feedback_rating || null,
        data.feedback_comment || null,
      ]);

      const newRequest = await this.findById(result.insertId);
      if (!newRequest) {
        throw createError('Failed to create request', 500);
      }
      return newRequest;
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to create request', 500);
    }
  }

  /**
   * Update a request
   */
  static async update(id: number, data: RequestUpdateInput): Promise<Request | null> {
    try {
      const updateFields: string[] = [];
      const values: any[] = [];

      if (data.technician_id !== undefined) {
        updateFields.push('technician_id = ?');
        values.push(data.technician_id);
      }
      if (data.category !== undefined) {
        updateFields.push('category = ?');
        values.push(data.category);
      }
      if (data.description !== undefined) {
        updateFields.push('description = ?');
        values.push(data.description);
      }
      if (data.media !== undefined) {
        updateFields.push('media = ?');
        values.push(data.media);
      }
      if (data.status !== undefined) {
        if (!Object.values(RequestStatus).includes(data.status)) {
          throw createError('Invalid request status', 400);
        }
        updateFields.push('status = ?');
        values.push(data.status);
      }
      if (data.feedback_rating !== undefined) {
        if (data.feedback_rating !== null && (data.feedback_rating < 1 || data.feedback_rating > 5)) {
          throw createError('Feedback rating must be between 1 and 5', 400);
        }
        updateFields.push('feedback_rating = ?');
        values.push(data.feedback_rating);
      }
      if (data.feedback_comment !== undefined) {
        updateFields.push('feedback_comment = ?');
        values.push(data.feedback_comment);
      }

      if (updateFields.length === 0) {
        return await this.findById(id);
      }

      values.push(id);
      const query = `UPDATE requests SET ${updateFields.join(', ')} WHERE id = ?`;
      await executeQuery(query, values);

      return await this.findById(id);
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to update request', 500);
    }
  }

  /**
   * Delete a request
   */
  static async delete(id: number): Promise<boolean> {
    try {
      const query = 'DELETE FROM requests WHERE id = ?';
      const result = await executeQuery<any>(query, [id]);
      return result.affectedRows > 0;
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to delete request', 500);
    }
  }

  /**
   * Assign request to technician
   */
  static async assignToTechnician(
    requestId: number,
    technicianId: number
  ): Promise<Request | null> {
    try {
      return await this.update(requestId, {
        technician_id: technicianId,
        status: RequestStatus.ASSIGNED,
      });
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to assign request to technician', 500);
    }
  }

  /**
   * Update request status
   */
  static async updateStatus(
    requestId: number,
    status: RequestStatus
  ): Promise<Request | null> {
    try {
      return await this.update(requestId, { status });
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to update request status', 500);
    }
  }
}

