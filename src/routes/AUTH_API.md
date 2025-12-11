# Authentication API Documentation

## Overview

JWT-based authentication system with password hashing using bcrypt and role-based access control.

## Endpoints

### POST /auth/register

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "role": "Resident",  // Optional: "Resident" | "Technician" | "Admin" (defaults to "Resident")
  "contact_info": "john.doe@example.com, +1234567890"
}
```

**Validation Rules:**
- `name`: Required, string, 2-255 characters
- `email`: Required, valid email format
- `password`: Required, string, minimum 8 characters, maximum 128 characters
- `contact_info`: Required, string
- `role`: Optional, must be one of: Resident, Technician, Admin

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "role": "Resident",
    "contact_info": "john.doe@example.com, +1234567890"
  }
}
```

**Error Responses:**
- `400`: Validation failed
- `409`: User with this email already exists
- `500`: Server error

---

### POST /auth/login

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `email`: Required, valid email format
- `password`: Required, string

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "role": "Resident",
    "contact_info": "john.doe@example.com, +1234567890"
  }
}
```

**Error Responses:**
- `400`: Validation failed
- `401`: Invalid email or password
- `500`: Server error

---

### GET /auth/me

Get current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "id": 1,
    "email": "john.doe@example.com",
    "role": "Resident"
  }
}
```

**Error Responses:**
- `401`: No token provided / Invalid token / Token expired
- `500`: Server error

---

## JWT Token

### Token Payload
```typescript
{
  userId: number;
  role: "Resident" | "Technician" | "Admin";
  email?: string;
}
```

### Token Usage
Include the token in the Authorization header:
```
Authorization: Bearer <your-token-here>
```

### Token Expiration
Default: 7 days (configurable via `JWT_EXPIRES_IN` environment variable)

---

## Authentication Middleware

### Protect Routes
Use `authenticate` middleware to protect routes:

```typescript
import { authenticate } from '../middlewares/auth.middleware';

router.get('/protected', authenticate, handler);
```

### Role-Based Authorization
Use `authorize` middleware for role-based access:

```typescript
import { authorize } from '../middlewares/auth.middleware';
import { UserRole } from '../types/models';

// Only Admin can access
router.get('/admin-only', authenticate, authorize(UserRole.ADMIN), handler);

// Admin or Technician can access
router.get('/staff-only', authenticate, authorize(UserRole.ADMIN, UserRole.TECHNICIAN), handler);
```

---

## Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt with configurable salt rounds (default: 10)
2. **JWT Tokens**: Secure token-based authentication
3. **Input Validation**: Comprehensive validation for all inputs
4. **Error Handling**: Proper error responses without exposing sensitive information
5. **Password Exclusion**: Passwords are never returned in API responses

---

## Environment Variables

```env
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
```

---

## Example Usage

### Register a new user:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "Resident",
    "contact_info": "john@example.com"
  }'
```

### Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Access protected route:
```bash
curl -X GET http://localhost:3000/auth/me \
  -H "Authorization: Bearer <your-token-here>"
```

