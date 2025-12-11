# Models Documentation

This project provides two approaches for database models:

1. **mysql2 Models** (Default) - Lightweight, direct SQL queries
2. **Sequelize Models** (Optional) - ORM with relationships and migrations

## mysql2 Models (Default)

Located in `src/models/`:
- `User.model.ts` - User model with mysql2
- `Request.model.ts` - Request model with mysql2
- `index.ts` - Model exports

### Usage Example

```typescript
import { UserModel, RequestModel, UserRole, RequestStatus } from './models';

// Create a user
const user = await UserModel.create({
  name: 'John Doe',
  role: UserRole.RESIDENT,
  contact_info: 'john@example.com'
});

// Find user by ID
const foundUser = await UserModel.findById(1);

// Create a request
const request = await RequestModel.create({
  resident_id: 1,
  category: 'Plumbing',
  description: 'Leaky faucet',
  status: RequestStatus.NEW
});

// Assign request to technician
const assigned = await RequestModel.assignToTechnician(1, 2);
```

## Sequelize Models (Optional)

Located in `src/models/sequelize/`:
- `User.sequelize.ts` - User Sequelize model
- `Request.sequelize.ts` - Request Sequelize model
- `index.ts` - Sequelize setup and exports

### Setup

1. Install Sequelize dependencies:
```bash
npm install sequelize
npm install --save-dev @types/sequelize
```

2. Update `package.json` to include sequelize

3. Initialize Sequelize in your application:
```typescript
import { sequelize, User, Request, testSequelizeConnection } from './models/sequelize';

// Test connection
await testSequelizeConnection();

// Use models
const user = await User.create({
  name: 'John Doe',
  role: 'Resident',
  contact_info: 'john@example.com'
});

const request = await Request.create({
  resident_id: user.id,
  category: 'Plumbing',
  description: 'Leaky faucet'
});

// With associations
const requestWithUsers = await Request.findByPk(1, {
  include: [
    { model: User, as: 'Resident' },
    { model: User, as: 'Technician' }
  ]
});
```

## Model Types

All types are defined in `src/types/models.ts`:

- `User` - User interface
- `UserCreateInput` - Input for creating users
- `UserUpdateInput` - Input for updating users
- `Request` - Request interface
- `RequestCreateInput` - Input for creating requests
- `RequestUpdateInput` - Input for updating requests
- `RequestWithUsers` - Request with populated user details
- `UserRole` - Enum: Resident | Technician | Admin
- `RequestStatus` - Enum: New | Assigned | In-Progress | Resolved

## Database Schema

See `database/schema.sql` for the complete SQL schema including:
- Users table with role enum
- Requests table with status enum and foreign keys
- Indexes for performance
- Sample data

