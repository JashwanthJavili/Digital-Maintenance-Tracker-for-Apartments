# Maintenance Request API Documentation

## Overview

API endpoints for managing maintenance requests with role-based access control and status flow validation.

## Status Flow

The request status follows a strict workflow:
- **New** → **Assigned** → **In-Progress** → **Resolved**

**Rules:**
- New requests can only transition to Assigned
- Assigned requests can only transition to In-Progress
- In-Progress requests can only transition to Resolved
- Resolved requests cannot be changed (final state)

## Endpoints

### POST /requests/create

Create a new maintenance request.

**Authentication:** Required (Resident or Admin)

**Authorization:** 
- Residents can only create requests for themselves
- Admins can create requests for any resident

**Request Body:**
```json
{
  "resident_id": 1,
  "category": "Plumbing",
  "description": "Leaky faucet in kitchen sink",
  "media": "https://example.com/image.jpg"  // Optional
}
```

**Validation:**
- `resident_id`: Required, positive integer
- `category`: Required, string, 2-255 characters
- `description`: Required, string, minimum 10 characters
- `media`: Optional, string (URL or file path)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Maintenance request created successfully",
  "data": {
    "id": 1,
    "resident_id": 1,
    "technician_id": null,
    "category": "Plumbing",
    "description": "Leaky faucet in kitchen sink",
    "media": "https://example.com/image.jpg",
    "status": "New",
    "feedback_rating": null,
    "created_at": "2024-01-01T10:00:00.000Z"
  }
}
```

**Error Responses:**
- `400`: Validation failed
- `401`: Not authenticated
- `403`: Insufficient permissions
- `500`: Server error

---

### GET /requests/byResident/:id

Get all requests for a specific resident.

**Authentication:** Required

**Authorization:**
- Residents can only view their own requests
- Admins and Technicians can view any resident's requests

**URL Parameters:**
- `id`: Resident ID (positive integer)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Requests fetched successfully",
  "data": [
    {
      "id": 1,
      "resident_id": 1,
      "technician_id": 3,
      "category": "Plumbing",
      "description": "Leaky faucet in kitchen sink",
      "media": null,
      "status": "Assigned",
      "feedback_rating": null,
      "created_at": "2024-01-01T10:00:00.000Z"
    }
  ]
}
```

**Error Responses:**
- `400`: Invalid resident ID parameter
- `401`: Not authenticated
- `403`: Insufficient permissions
- `500`: Server error

---

### GET /requests/byTechnician/:id

Get all requests assigned to a specific technician.

**Authentication:** Required (Technician or Admin)

**Authorization:**
- Technicians can only view their own assigned requests
- Admins can view any technician's requests

**URL Parameters:**
- `id`: Technician ID (positive integer)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Requests fetched successfully",
  "data": [
    {
      "id": 1,
      "resident_id": 1,
      "technician_id": 3,
      "category": "Plumbing",
      "description": "Leaky faucet in kitchen sink",
      "media": null,
      "status": "In-Progress",
      "feedback_rating": null,
      "created_at": "2024-01-01T10:00:00.000Z"
    }
  ]
}
```

**Error Responses:**
- `400`: Invalid technician ID parameter
- `401`: Not authenticated
- `403`: Insufficient permissions
- `500`: Server error

---

### PUT /requests/updateStatus

Update the status of a maintenance request.

**Authentication:** Required (Technician or Admin)

**Authorization:**
- Technicians can only update requests assigned to them
- Admins can update any request

**Request Body:**
```json
{
  "request_id": 1,
  "status": "In-Progress"
}
```

**Validation:**
- `request_id`: Required, positive integer
- `status`: Required, must be one of: "New", "Assigned", "In-Progress", "Resolved"
- Status transition must follow the flow: New → Assigned → In-Progress → Resolved

**Status Transition Rules:**
- Current: "New" → Allowed: "Assigned"
- Current: "Assigned" → Allowed: "In-Progress"
- Current: "In-Progress" → Allowed: "Resolved"
- Current: "Resolved" → Allowed: None (final state)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Request status updated successfully",
  "data": {
    "id": 1,
    "resident_id": 1,
    "technician_id": 3,
    "category": "Plumbing",
    "description": "Leaky faucet in kitchen sink",
    "media": null,
    "status": "In-Progress",
    "feedback_rating": null,
    "created_at": "2024-01-01T10:00:00.000Z"
  }
}
```

**Error Responses:**
- `400`: Validation failed / Invalid status transition
- `401`: Not authenticated
- `403`: Insufficient permissions / Not assigned to you
- `404`: Request not found
- `500`: Server error

---

### PUT /requests/assignTechnician

Assign a technician to a maintenance request.

**Authentication:** Required (Admin only)

**Authorization:** Admin only

**Request Body:**
```json
{
  "request_id": 1,
  "technician_id": 3
}
```

**Validation:**
- `request_id`: Required, positive integer
- `technician_id`: Required, positive integer
- Request must be in "New" status

**Success Response (200):**
```json
{
  "success": true,
  "message": "Technician assigned successfully",
  "data": {
    "id": 1,
    "resident_id": 1,
    "technician_id": 3,
    "category": "Plumbing",
    "description": "Leaky faucet in kitchen sink",
    "media": null,
    "status": "Assigned",
    "feedback_rating": null,
    "created_at": "2024-01-01T10:00:00.000Z"
  }
}
```

**Note:** Assigning a technician automatically updates the request status to "Assigned".

**Error Responses:**
- `400`: Validation failed / Request not in "New" status
- `401`: Not authenticated
- `403`: Insufficient permissions (Admin only)
- `404`: Request not found
- `500`: Server error

---

## Role-Based Access Summary

| Endpoint | Resident | Technician | Admin |
|----------|----------|------------|-------|
| POST /requests/create | ✅ (own only) | ❌ | ✅ (any) |
| GET /requests/byResident/:id | ✅ (own only) | ✅ (any) | ✅ (any) |
| GET /requests/byTechnician/:id | ❌ | ✅ (own only) | ✅ (any) |
| PUT /requests/updateStatus | ❌ | ✅ (assigned only) | ✅ (any) |
| PUT /requests/assignTechnician | ❌ | ❌ | ✅ |

---

## Example Usage

### Create a request (as Resident):
```bash
curl -X POST http://localhost:3000/requests/create \
  -H "Authorization: Bearer <resident-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "resident_id": 1,
    "category": "Plumbing",
    "description": "Leaky faucet in kitchen sink"
  }'
```

### Get requests by resident:
```bash
curl -X GET http://localhost:3000/requests/byResident/1 \
  -H "Authorization: Bearer <token>"
```

### Assign technician (as Admin):
```bash
curl -X PUT http://localhost:3000/requests/assignTechnician \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "request_id": 1,
    "technician_id": 3
  }'
```

### Update status (as Technician):
```bash
curl -X PUT http://localhost:3000/requests/updateStatus \
  -H "Authorization: Bearer <technician-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "request_id": 1,
    "status": "In-Progress"
  }'
```

---

## Status Flow Diagram

```
┌─────┐
│ New │
└──┬──┘
   │ (Admin assigns technician)
   ▼
┌──────────┐
│ Assigned │
└──┬───────┘
   │ (Technician starts work)
   ▼
┌─────────────┐
│ In-Progress │
└──┬──────────┘
   │ (Technician completes work)
   ▼
┌──────────┐
│ Resolved │
└──────────┘
   │ (Final state - no further changes)
```

---

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error (development only)"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

