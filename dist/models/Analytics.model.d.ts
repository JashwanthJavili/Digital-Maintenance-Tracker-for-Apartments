export interface TechnicianPerformance {
    technician_id: number;
    total_requests: number;
    avg_rating: number | null;
    resolved_count: number;
}
export declare class AnalyticsModel {
    /**
     * Get technician performance metrics
     * Efficiently computes aggregates using SQL GROUP BY
     */
    static getTechnicianPerformance(): Promise<TechnicianPerformance[]>;
}
//# sourceMappingURL=Analytics.model.d.ts.map