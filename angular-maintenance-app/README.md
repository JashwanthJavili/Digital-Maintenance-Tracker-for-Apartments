# Maintenance Tracking System - Angular Frontend

A comprehensive Angular application for managing maintenance requests with role-based access control.

## Project Structure

```
angular-maintenance-app/
├── src/
│   ├── app/
│   │   ├── auth/                    # Authentication module
│   │   │   ├── components/
│   │   │   │   └── login/           # Login component
│   │   │   └── auth-routing.module.ts
│   │   │
│   │   ├── resident/               # Resident module
│   │   │   ├── components/
│   │   │   │   ├── maintenance-request/    # Create request
│   │   │   │   └── request-history/         # View history
│   │   │   └── resident-routing.module.ts
│   │   │
│   │   ├── technician/             # Technician module
│   │   │   ├── components/
│   │   │   │   └── technician-dashboard/   # Dashboard
│   │   │   └── technician-routing.module.ts
│   │   │
│   │   ├── admin/                   # Admin module
│   │   │   ├── components/
│   │   │   │   └── admin-dashboard/         # Dashboard
│   │   │   └── admin-routing.module.ts
│   │   │
│   │   ├── shared/                  # Shared module
│   │   │   ├── components/          # Reusable components
│   │   │   ├── services/            # Shared services
│   │   │   ├── guards/              # Route guards
│   │   │   └── models/              # TypeScript models
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.module.ts
│   │   └── app-routing.module.ts
│   │
│   ├── styles.scss
│   └── index.html
│
├── angular.json
├── package.json
└── tsconfig.json
```

## Features

- ✅ **Authentication** - Login with JWT tokens
- ✅ **Role-Based Access** - Resident, Technician, Admin roles
- ✅ **Maintenance Requests** - Create and track requests
- ✅ **Request History** - View all requests
- ✅ **Technician Dashboard** - Manage assigned requests
- ✅ **Admin Dashboard** - Assign technicians and manage requests
- ✅ **Angular Material UI** - Modern Material Design components
- ✅ **Route Guards** - Protect routes based on authentication and roles

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Install Angular Material:**
```bash
ng add @angular/material
```

3. **Start development server:**
```bash
npm start
# or
ng serve
```

4. **Open browser:**
Navigate to `http://localhost:4200`

## Modules

### Auth Module
- Login component
- JWT token management
- Authentication guards

### Resident Module
- Create maintenance requests
- View request history
- Track request status

### Technician Module
- View assigned requests
- Update request status
- Mark requests as in-progress or resolved

### Admin Module
- View all requests
- Assign technicians to requests
- Manage system-wide operations

### Shared Module
- Common components (loading spinner, error messages)
- Shared services (AuthService, RequestService)
- Route guards (AuthGuard, RoleGuard)
- TypeScript models

## Routing

- `/auth/login` - Login page
- `/resident/requests` - Create request (Resident only)
- `/resident/history` - Request history (Resident only)
- `/technician` - Technician dashboard (Technician only)
- `/admin` - Admin dashboard (Admin only)

## Services

### AuthService
- `login()` - Authenticate user
- `register()` - Register new user
- `logout()` - Clear session
- `getToken()` - Get JWT token
- `getCurrentUser()` - Get current user

### RequestService
- `createRequest()` - Create new request
- `getRequestsByResident()` - Get resident's requests
- `getRequestsByTechnician()` - Get technician's requests
- `updateStatus()` - Update request status
- `assignTechnician()` - Assign technician to request

## Guards

### AuthGuard
Protects routes requiring authentication.

### RoleGuard
Protects routes requiring specific roles.

## API Configuration

Update the API URL in services:
```typescript
// src/app/shared/services/auth.service.ts
private readonly API_URL = 'http://localhost:3000';
```

## Build

```bash
# Development build
ng build

# Production build
ng build --configuration production
```

## Technologies

- Angular 17
- Angular Material
- TypeScript
- RxJS
- Angular Router
- Angular Forms (Reactive Forms)

## Development

This project was generated with [Angular CLI](https://github.com/angular/angular-cli).

