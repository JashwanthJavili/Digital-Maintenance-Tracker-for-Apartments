import { AsyncHandler } from '../types';
export declare class RequestController {
    /**
     * Create a new maintenance request
     * POST /requests/create
     */
    static create: AsyncHandler;
    /**
     * Get requests by resident ID
     * GET /requests/byResident/:id
     */
    static getByResident: AsyncHandler;
    /**
     * Get requests by technician ID
     * GET /requests/byTechnician/:id
     */
    static getByTechnician: AsyncHandler;
    /**
     * Update request status
     * PUT /requests/updateStatus
     */
    static updateStatus: AsyncHandler;
    /**
     * Assign technician to request
     * PUT /requests/assignTechnician
     */
    static assignTechnician: AsyncHandler;
    /**
     * Get all requests (Admin only)
     * GET /requests/all
     */
    static getAll: AsyncHandler;
    /**
     * Get requests by status (Admin only)
     * GET /requests/byStatus/:status
     */
    static getByStatus: AsyncHandler;
    /**
     * Add feedback to a request (Resident only, for their own requests)
     * PUT /requests/addFeedback
     */
    static addFeedback: AsyncHandler;
}
//# sourceMappingURL=request.controller.d.ts.map