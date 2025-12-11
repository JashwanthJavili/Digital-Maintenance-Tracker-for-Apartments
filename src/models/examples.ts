/**
 * Example usage of mysql2 models
 * This file demonstrates how to use the User and Request models
 */

import { UserModel, RequestModel, UserRole, RequestStatus } from './index';

// Example: Create a new resident user
export async function createResidentExample() {
  try {
    const user = await UserModel.create({
      name: 'John Doe',
      role: UserRole.RESIDENT,
      contact_info: 'john.doe@example.com, +1234567890',
      password: 'password123',
    });
    console.log('Created user:', user);
    return user;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

// Example: Create a technician user
export async function createTechnicianExample() {
  try {
    const user = await UserModel.create({
      name: 'Mike Johnson',
      role: UserRole.TECHNICIAN,
      contact_info: 'mike.johnson@example.com, +1234567892',
      password: 'password123',
    });
    console.log('Created technician:', user);
    return user;
  } catch (error) {
    console.error('Error creating technician:', error);
    throw error;
  }
}

// Example: Create a new request
export async function createRequestExample(residentId: number) {
  try {
    const request = await RequestModel.create({
      resident_id: residentId,
      category: 'Plumbing',
      description: 'Leaky faucet in kitchen sink',
      media: null,
      status: RequestStatus.NEW,
    });
    console.log('Created request:', request);
    return request;
  } catch (error) {
    console.error('Error creating request:', error);
    throw error;
  }
}

// Example: Assign request to technician
export async function assignRequestExample(requestId: number, technicianId: number) {
  try {
    const request = await RequestModel.assignToTechnician(requestId, technicianId);
    console.log('Assigned request:', request);
    return request;
  } catch (error) {
    console.error('Error assigning request:', error);
    throw error;
  }
}

// Example: Update request status
export async function updateRequestStatusExample(requestId: number) {
  try {
    const request = await RequestModel.updateStatus(requestId, RequestStatus.IN_PROGRESS);
    console.log('Updated request status:', request);
    return request;
  } catch (error) {
    console.error('Error updating request status:', error);
    throw error;
  }
}

// Example: Get request with user details
export async function getRequestWithUsersExample(requestId: number) {
  try {
    const request = await RequestModel.findByIdWithUsers(requestId);
    if (request) {
      console.log('Request:', request);
      console.log('Resident:', request.resident);
      console.log('Technician:', request.technician);
    }
    return request;
  } catch (error) {
    console.error('Error fetching request:', error);
    throw error;
  }
}

// Example: Get all requests by resident
export async function getResidentRequestsExample(residentId: number) {
  try {
    const requests = await RequestModel.findByResidentId(residentId);
    console.log(`Found ${requests.length} requests for resident ${residentId}`);
    return requests;
  } catch (error) {
    console.error('Error fetching resident requests:', error);
    throw error;
  }
}

// Example: Get all requests by technician
export async function getTechnicianRequestsExample(technicianId: number) {
  try {
    const requests = await RequestModel.findByTechnicianId(technicianId);
    console.log(`Found ${requests.length} requests for technician ${technicianId}`);
    return requests;
  } catch (error) {
    console.error('Error fetching technician requests:', error);
    throw error;
  }
}

// Example: Get all users by role
export async function getUsersByRoleExample(role: UserRole) {
  try {
    const users = await UserModel.findByRole(role);
    console.log(`Found ${users.length} users with role ${role}`);
    return users;
  } catch (error) {
    console.error('Error fetching users by role:', error);
    throw error;
  }
}

// Example: Add feedback rating to resolved request
export async function addFeedbackExample(requestId: number, rating: number) {
  try {
    const request = await RequestModel.update(requestId, {
      feedback_rating: rating,
      status: RequestStatus.RESOLVED,
    });
    console.log('Added feedback:', request);
    return request;
  } catch (error) {
    console.error('Error adding feedback:', error);
    throw error;
  }
}

