/**
 * Example usage of mysql2 models
 * This file demonstrates how to use the User and Request models
 */
import { UserRole } from './index';
export declare function createResidentExample(): Promise<import("./index").User>;
export declare function createTechnicianExample(): Promise<import("./index").User>;
export declare function createRequestExample(residentId: number): Promise<import("./index").Request>;
export declare function assignRequestExample(requestId: number, technicianId: number): Promise<import("./index").Request | null>;
export declare function updateRequestStatusExample(requestId: number): Promise<import("./index").Request | null>;
export declare function getRequestWithUsersExample(requestId: number): Promise<import("./index").RequestWithUsers | null>;
export declare function getResidentRequestsExample(residentId: number): Promise<import("./index").Request[]>;
export declare function getTechnicianRequestsExample(technicianId: number): Promise<import("./index").Request[]>;
export declare function getUsersByRoleExample(role: UserRole): Promise<import("./index").User[]>;
export declare function addFeedbackExample(requestId: number, rating: number): Promise<import("./index").Request | null>;
//# sourceMappingURL=examples.d.ts.map