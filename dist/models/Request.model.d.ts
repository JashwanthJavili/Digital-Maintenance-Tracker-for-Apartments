import { Request, RequestCreateInput, RequestUpdateInput, RequestStatus, RequestWithUsers } from '../types/models';
export declare class RequestModel {
    /**
     * Get all requests
     */
    static findAll(): Promise<Request[]>;
    /**
     * Get request by ID
     */
    static findById(id: number): Promise<Request | null>;
    /**
     * Get request by ID with user details
     */
    static findByIdWithUsers(id: number): Promise<RequestWithUsers | null>;
    /**
     * Get requests by resident ID
     */
    static findByResidentId(residentId: number): Promise<Request[]>;
    /**
     * Get requests by technician ID
     */
    static findByTechnicianId(technicianId: number): Promise<Request[]>;
    /**
     * Get requests by status
     */
    static findByStatus(status: RequestStatus): Promise<Request[]>;
    /**
     * Create a new request
     */
    static create(data: RequestCreateInput): Promise<Request>;
    /**
     * Update a request
     */
    static update(id: number, data: RequestUpdateInput): Promise<Request | null>;
    /**
     * Delete a request
     */
    static delete(id: number): Promise<boolean>;
    /**
     * Assign request to technician
     */
    static assignToTechnician(requestId: number, technicianId: number): Promise<Request | null>;
    /**
     * Update request status
     */
    static updateStatus(requestId: number, status: RequestStatus): Promise<Request | null>;
}
//# sourceMappingURL=Request.model.d.ts.map