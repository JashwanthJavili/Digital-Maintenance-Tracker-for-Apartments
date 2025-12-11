"use strict";
/**
 * Example usage of mysql2 models
 * This file demonstrates how to use the User and Request models
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createResidentExample = createResidentExample;
exports.createTechnicianExample = createTechnicianExample;
exports.createRequestExample = createRequestExample;
exports.assignRequestExample = assignRequestExample;
exports.updateRequestStatusExample = updateRequestStatusExample;
exports.getRequestWithUsersExample = getRequestWithUsersExample;
exports.getResidentRequestsExample = getResidentRequestsExample;
exports.getTechnicianRequestsExample = getTechnicianRequestsExample;
exports.getUsersByRoleExample = getUsersByRoleExample;
exports.addFeedbackExample = addFeedbackExample;
const index_1 = require("./index");
// Example: Create a new resident user
async function createResidentExample() {
    try {
        const user = await index_1.UserModel.create({
            name: 'John Doe',
            role: index_1.UserRole.RESIDENT,
            contact_info: 'john.doe@example.com, +1234567890',
            password: 'password123',
        });
        console.log('Created user:', user);
        return user;
    }
    catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}
// Example: Create a technician user
async function createTechnicianExample() {
    try {
        const user = await index_1.UserModel.create({
            name: 'Mike Johnson',
            role: index_1.UserRole.TECHNICIAN,
            contact_info: 'mike.johnson@example.com, +1234567892',
            password: 'password123',
        });
        console.log('Created technician:', user);
        return user;
    }
    catch (error) {
        console.error('Error creating technician:', error);
        throw error;
    }
}
// Example: Create a new request
async function createRequestExample(residentId) {
    try {
        const request = await index_1.RequestModel.create({
            resident_id: residentId,
            category: 'Plumbing',
            description: 'Leaky faucet in kitchen sink',
            media: null,
            status: index_1.RequestStatus.NEW,
        });
        console.log('Created request:', request);
        return request;
    }
    catch (error) {
        console.error('Error creating request:', error);
        throw error;
    }
}
// Example: Assign request to technician
async function assignRequestExample(requestId, technicianId) {
    try {
        const request = await index_1.RequestModel.assignToTechnician(requestId, technicianId);
        console.log('Assigned request:', request);
        return request;
    }
    catch (error) {
        console.error('Error assigning request:', error);
        throw error;
    }
}
// Example: Update request status
async function updateRequestStatusExample(requestId) {
    try {
        const request = await index_1.RequestModel.updateStatus(requestId, index_1.RequestStatus.IN_PROGRESS);
        console.log('Updated request status:', request);
        return request;
    }
    catch (error) {
        console.error('Error updating request status:', error);
        throw error;
    }
}
// Example: Get request with user details
async function getRequestWithUsersExample(requestId) {
    try {
        const request = await index_1.RequestModel.findByIdWithUsers(requestId);
        if (request) {
            console.log('Request:', request);
            console.log('Resident:', request.resident);
            console.log('Technician:', request.technician);
        }
        return request;
    }
    catch (error) {
        console.error('Error fetching request:', error);
        throw error;
    }
}
// Example: Get all requests by resident
async function getResidentRequestsExample(residentId) {
    try {
        const requests = await index_1.RequestModel.findByResidentId(residentId);
        console.log(`Found ${requests.length} requests for resident ${residentId}`);
        return requests;
    }
    catch (error) {
        console.error('Error fetching resident requests:', error);
        throw error;
    }
}
// Example: Get all requests by technician
async function getTechnicianRequestsExample(technicianId) {
    try {
        const requests = await index_1.RequestModel.findByTechnicianId(technicianId);
        console.log(`Found ${requests.length} requests for technician ${technicianId}`);
        return requests;
    }
    catch (error) {
        console.error('Error fetching technician requests:', error);
        throw error;
    }
}
// Example: Get all users by role
async function getUsersByRoleExample(role) {
    try {
        const users = await index_1.UserModel.findByRole(role);
        console.log(`Found ${users.length} users with role ${role}`);
        return users;
    }
    catch (error) {
        console.error('Error fetching users by role:', error);
        throw error;
    }
}
// Example: Add feedback rating to resolved request
async function addFeedbackExample(requestId, rating) {
    try {
        const request = await index_1.RequestModel.update(requestId, {
            feedback_rating: rating,
            status: index_1.RequestStatus.RESOLVED,
        });
        console.log('Added feedback:', request);
        return request;
    }
    catch (error) {
        console.error('Error adding feedback:', error);
        throw error;
    }
}
//# sourceMappingURL=examples.js.map