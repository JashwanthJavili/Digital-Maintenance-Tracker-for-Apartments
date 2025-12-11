import { AsyncHandler } from '../types';
export interface TechnicianPerformance {
    technician_id: number;
    total_requests: number;
    avg_rating: number | null;
    resolved_count: number;
}
export declare class AnalyticsController {
    /**
     * Get technician performance analytics
     * GET /analytics/technicianPerformance
     */
    static getTechnicianPerformance: AsyncHandler;
}
//# sourceMappingURL=analytics.controller.d.ts.map