# Global Error Handling Middleware

## Overview

A comprehensive error handling middleware for Express.js that catches async errors, logs them appropriately, and sends user-friendly JSON responses. It handles different error types (validation, database, JWT) separately with appropriate status codes and messages.

## Features

- ✅ **Async Error Catching** - Automatically catches errors from async route handlers
- ✅ **Comprehensive Logging** - Logs errors with request context (method, URL, IP, user ID)
- ✅ **User-Friendly Responses** - Sends clean JSON error responses
- ✅ **Error Type Detection** - Handles validation, database, and JWT errors separately
- ✅ **Environment-Aware** - Different error details in development vs production
- ✅ **TypeScript Support** - Fully typed with TypeScript best practices

## Error Types Handled

### 1. Operational Errors
Errors created using `createError()` - expected errors that should be handled gracefully.

```typescript
throw createError('User not found', 404);
```

### 2. Validation Errors
Errors with validation details - field-specific error messages.

```typescript
throw createValidationError([
  { field: 'email', message: 'Email is required' },
  { field: 'password', message: 'Password must be at least 8 characters' }
]);
```

### 3. Database Errors
MySQL/database-specific errors with automatic handling:
- Duplicate entry errors → 409 Conflict
- Foreign key constraint errors → 400 Bad Request
- Connection errors → 503 Service Unavailable
- Generic database errors → 500 Internal Server Error

```typescript
throw createDatabaseError(dbError, 'Database operation failed');
```

### 4. JWT Errors
Authentication token errors:
- TokenExpiredError → 401 Unauthorized
- JsonWebTokenError → 401 Unauthorized

### 5. Programming Errors
Unexpected errors (500) - logged as errors, generic message in production.

## Usage

### 1. Setup in Express App

```typescript
import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

const app = express();

// ... your routes ...

// 404 handler (must be before errorHandler)
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);
```

### 2. Using asyncHandler

Wrap async route handlers to automatically catch errors:

```typescript
import { asyncHandler } from './middlewares/errorHandler';

router.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await UserModel.findById(req.params.id);
  if (!user) {
    throw createError('User not found', 404);
  }
  res.json({ success: true, data: user });
}));
```

### 3. Creating Custom Errors

```typescript
import { createError, createValidationError } from './middlewares/errorHandler';

// Simple error
throw createError('Resource not found', 404);

// Validation error with multiple fields
throw createValidationError([
  { field: 'email', message: 'Invalid email format' },
  { field: 'age', message: 'Age must be a positive number' }
]);
```

### 4. Error Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response (Development):**
```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Validation failed",
  "errors": [
    { "field": "email", "message": "Email is required" }
  ],
  "stack": "Error: Validation failed\n    at ...",
  "name": "ValidationError"
}
```

**Error Response (Production):**
```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Validation failed",
  "errors": [
    { "field": "email", "message": "Email is required" }
  ]
}
```

## Error Logging

Errors are logged with comprehensive context:

```
[ERROR] 2024-01-01T10:00:00.000Z
Method: GET
URL: /api/users/123
IP: ::1
User ID: 1
User Agent: Mozilla/5.0...
Error: OperationalError
Message: User not found
Status Code: 404
Stack: Error: User not found
    at ...
```

**Log Levels:**
- **Warning**: Operational errors (expected errors)
- **Error**: Programming errors (unexpected errors)

## Database Error Handling

The middleware automatically handles common MySQL errors:

| Error Code | HTTP Status | Message |
|------------|-------------|---------|
| ER_DUP_ENTRY | 409 | Field already exists |
| ER_NO_REFERENCED_ROW_2 | 400 | Referenced record does not exist |
| ECONNREFUSED | 503 | Database connection failed |
| ETIMEDOUT | 503 | Database connection timeout |
| Other | 500 | Database operation failed |

## Validation Error Handling

Validation errors return a 400 status with field-specific errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email is required",
      "value": null
    },
    {
      "field": "password",
      "message": "Password must be at least 8 characters",
      "value": "123"
    }
  ]
}
```

## Status Code Guidelines

| Status Code | Usage |
|-------------|-------|
| 400 | Bad Request - Validation errors, invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Duplicate entry, resource conflict |
| 500 | Internal Server Error - Unexpected errors |
| 503 | Service Unavailable - Database connection issues |

## Best Practices

1. **Use asyncHandler** for all async route handlers
2. **Create operational errors** for expected errors (404, 400, etc.)
3. **Let programming errors** bubble up naturally (they'll be caught)
4. **Use createValidationError** for form validation
5. **Don't expose sensitive information** in production error messages
6. **Log errors appropriately** - warnings for operational, errors for programming

## Example Controller

```typescript
import { asyncHandler, createError, createValidationError } from '../middlewares/errorHandler';
import { Request, Response } from 'express';

export const getUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  
  if (!id || isNaN(Number(id))) {
    throw createValidationError([
      { field: 'id', message: 'Invalid user ID' }
    ]);
  }
  
  const user = await UserModel.findById(Number(id));
  
  if (!user) {
    throw createError('User not found', 404);
  }
  
  res.json({ success: true, data: user });
});
```

## TypeScript Types

```typescript
interface CustomError extends Error {
  statusCode?: number;
  status?: string;
  isOperational?: boolean;
  code?: string | number;
  errno?: number;
  sqlState?: string;
  sqlMessage?: string;
  errors?: ValidationError[];
}

interface ValidationError {
  field: string;
  message: string;
  value?: any;
}
```

