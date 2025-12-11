# Role-Based Authorization Middlewares

## Overview

Three dedicated middleware functions for role-based access control:
- `requireResident` - Requires Resident role
- `requireTechnician` - Requires Technician role
- `requireAdmin` - Requires Admin role

Each middleware:
1. Reads JWT token from Authorization header
2. Verifies the token
3. Checks user's role matches the required role
4. Returns 403 Forbidden if role doesn't match
5. Returns 401 Unauthorized if token is missing or invalid

## Usage

### requireResident

Protect routes that only Residents can access:

```typescript
import { requireResident } from '../middlewares/auth.middleware';

router.post('/requests/create', requireResident, asyncHandler(RequestController.create));
```

**Behavior:**
- ✅ Allows: Users with Resident role
- ❌ Blocks: Users with Technician or Admin role (403)
- ❌ Blocks: Unauthenticated users (401)

### requireTechnician

Protect routes that only Technicians can access:

```typescript
import { requireTechnician } from '../middlewares/auth.middleware';

router.get('/requests/assigned', requireTechnician, asyncHandler(RequestController.getAssigned));
```

**Behavior:**
- ✅ Allows: Users with Technician role
- ❌ Blocks: Users with Resident or Admin role (403)
- ❌ Blocks: Unauthenticated users (401)

### requireAdmin

Protect routes that only Admins can access:

```typescript
import { requireAdmin } from '../middlewares/auth.middleware';

router.put('/requests/assign', requireAdmin, asyncHandler(RequestController.assignTechnician));
```

**Behavior:**
- ✅ Allows: Users with Admin role
- ❌ Blocks: Users with Resident or Technician role (403)
- ❌ Blocks: Unauthenticated users (401)

## Examples

### Example 1: Resident-only route

```typescript
import express from 'express';
import { requireResident } from '../middlewares/auth.middleware';
import { asyncHandler } from '../middlewares/errorHandler';

const router = express.Router();

router.post(
  '/my-requests',
  requireResident,
  asyncHandler(async (req, res) => {
    const user = (req as any).user; // User is guaranteed to be Resident
    const requests = await RequestModel.findByResidentId(user.id);
    res.json({ success: true, data: requests });
  })
);
```

### Example 2: Technician-only route

```typescript
router.get(
  '/my-assignments',
  requireTechnician,
  asyncHandler(async (req, res) => {
    const user = (req as any).user; // User is guaranteed to be Technician
    const requests = await RequestModel.findByTechnicianId(user.id);
    res.json({ success: true, data: requests });
  })
);
```

### Example 3: Admin-only route

```typescript
router.delete(
  '/users/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const user = (req as any).user; // User is guaranteed to be Admin
    await UserModel.delete(Number(req.params.id));
    res.json({ success: true, message: 'User deleted' });
  })
);
```

### Example 4: Combining with other middlewares

```typescript
router.put(
  '/requests/:id/status',
  requireTechnician,        // Must be Technician
  validateUpdateStatus,     // Validate request body
  asyncHandler(RequestController.updateStatus)
);
```

## Error Responses

### 401 Unauthorized (No token or invalid token)

```json
{
  "success": false,
  "message": "No token provided",
  "error": "No token provided"
}
```

### 403 Forbidden (Wrong role)

```json
{
  "success": false,
  "message": "Access denied. Resident role required",
  "error": "Access denied. Resident role required"
}
```

## Comparison with Other Middlewares

### vs `authenticate` + `authorize`

**Using `authenticate` + `authorize`:**
```typescript
router.get('/route', authenticate, authorize(UserRole.RESIDENT), handler);
```

**Using `requireResident`:**
```typescript
router.get('/route', requireResident, handler);
```

**Advantages of role-specific middlewares:**
- More concise and readable
- Single middleware does both authentication and authorization
- Clearer intent in code
- Less chance of forgetting to add `authenticate`

**When to use `authorize`:**
- When you need to allow multiple roles: `authorize(UserRole.ADMIN, UserRole.TECHNICIAN)`
- When you want to separate authentication from authorization logic

## Request Object

After passing through any of these middlewares, the request object will have a `user` property:

```typescript
interface RequestWithUser extends Request {
  user: {
    id: number;
    email?: string;
    role: UserRole;
  };
}
```

## Security Notes

1. **Always use HTTPS** in production to protect JWT tokens
2. **Token expiration** - Tokens expire based on `JWT_EXPIRES_IN` setting
3. **Role changes** - If a user's role changes, they need to login again to get a new token
4. **Token storage** - Store tokens securely on the client side

## Best Practices

1. **Use specific middlewares** for single-role requirements
2. **Use `authorize`** when multiple roles are allowed
3. **Combine with validation** middlewares as needed
4. **Don't skip authentication** - these middlewares handle it automatically
5. **Test role-based access** in your test suite

## Testing

Example test cases:

```typescript
// Test Resident access
test('should allow Resident to access route', async () => {
  const token = generateToken({ userId: 1, role: UserRole.RESIDENT });
  const response = await request(app)
    .get('/resident-route')
    .set('Authorization', `Bearer ${token}`);
  expect(response.status).toBe(200);
});

// Test Technician blocked from Resident route
test('should block Technician from Resident route', async () => {
  const token = generateToken({ userId: 1, role: UserRole.TECHNICIAN });
  const response = await request(app)
    .get('/resident-route')
    .set('Authorization', `Bearer ${token}`);
  expect(response.status).toBe(403);
});
```

