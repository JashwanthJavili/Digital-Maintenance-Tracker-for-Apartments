import { executeQuery } from '../config/database';
import { createError } from '../middlewares/errorHandler';
import { RequestStatus } from '../types/models';

export interface TechnicianPerformance {
  technician_id: number;
  total_requests: number;
  avg_rating: number | null;
  resolved_count: number;
}

export class AnalyticsModel {
  /**
   * Get technician performance metrics
   * Efficiently computes aggregates using SQL GROUP BY
   */
  static async getTechnicianPerformance(): Promise<TechnicianPerformance[]> {
    try {
      // Single efficient query that computes all aggregates
      // Uses GROUP BY and aggregate functions for optimal performance
      const query = `
        SELECT 
          technician_id,
          COUNT(*) as total_requests,
          CAST(AVG(CASE WHEN feedback_rating IS NOT NULL THEN feedback_rating ELSE NULL END) AS DECIMAL(5,2)) as avg_rating,
          SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as resolved_count
        FROM requests
        WHERE technician_id IS NOT NULL
        GROUP BY technician_id
        ORDER BY total_requests DESC, avg_rating DESC NULLS LAST
      `;

      const results = await executeQuery<any[]>(query, [RequestStatus.RESOLVED]);

      // Transform results to ensure proper types
      return results.map((row) => ({
        technician_id: Number(row.technician_id),
        total_requests: Number(row.total_requests) || 0,
        avg_rating: row.avg_rating !== null && row.avg_rating !== undefined 
          ? parseFloat(Number(row.avg_rating).toFixed(2)) 
          : null,
        resolved_count: Number(row.resolved_count) || 0,
      }));
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Failed to fetch technician performance data', 500);
    }
  }
}

