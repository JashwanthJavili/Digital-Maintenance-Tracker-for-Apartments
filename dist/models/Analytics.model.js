"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsModel = void 0;
const database_1 = require("../config/database");
const errorHandler_1 = require("../middlewares/errorHandler");
const models_1 = require("../types/models");
class AnalyticsModel {
    /**
     * Get technician performance metrics
     * Efficiently computes aggregates using SQL GROUP BY
     */
    static async getTechnicianPerformance() {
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
            const results = await (0, database_1.executeQuery)(query, [models_1.RequestStatus.RESOLVED]);
            // Transform results to ensure proper types
            return results.map((row) => ({
                technician_id: Number(row.technician_id),
                total_requests: Number(row.total_requests) || 0,
                avg_rating: row.avg_rating !== null && row.avg_rating !== undefined
                    ? parseFloat(Number(row.avg_rating).toFixed(2))
                    : null,
                resolved_count: Number(row.resolved_count) || 0,
            }));
        }
        catch (error) {
            if (error.statusCode)
                throw error;
            throw (0, errorHandler_1.createError)('Failed to fetch technician performance data', 500);
        }
    }
}
exports.AnalyticsModel = AnalyticsModel;
//# sourceMappingURL=Analytics.model.js.map