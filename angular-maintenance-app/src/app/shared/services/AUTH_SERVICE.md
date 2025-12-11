# AuthService Documentation

## Overview

The `AuthService` provides authentication functionality including JWT token management, user session handling, and role-based access control.

## Methods

### `login(credentials: LoginRequest): Observable<LoginResponse>`

Authenticates a user and stores the JWT token in localStorage.

**Parameters:**
- `credentials`: LoginRequest object with email and password

**Returns:**
- Observable<LoginResponse> containing the JWT token and user data

**Example:**
```typescript
this.authService.login({ email: 'user@example.com', password: 'password123' })
  .subscribe(response => {
    if (response.success) {
      // User is now logged in
      console.log('Token:', response.token);
    }
  });
```

### `isLoggedIn(): boolean`

Checks if the user is currently logged in.

**Returns:**
- `true` if a valid token exists, `false` otherwise

**Example:**
```typescript
if (this.authService.isLoggedIn()) {
  // User is authenticated
}
```

### `getRole(): UserRole | null`

Gets the current user's role.

**Returns:**
- UserRole enum value or `null` if not logged in

**Example:**
```typescript
const role = this.authService.getRole();
if (role === UserRole.ADMIN) {
  // User is an admin
}
```

### `logout(): void`

Logs out the current user by clearing all authentication data and redirecting to login page.

**Example:**
```typescript
this.authService.logout();
```

### `getToken(): string | null`

Gets the JWT token from localStorage.

**Returns:**
- JWT token string or `null` if not found

**Example:**
```typescript
const token = this.authService.getToken();
```

### `getCurrentUser(): User | null`

Gets the current user object.

**Returns:**
- User object or `null` if not logged in

**Example:**
```typescript
const user = this.authService.getCurrentUser();
if (user) {
  console.log('User:', user.name);
}
```

## Observables

### `currentUser$: Observable<User | null>`

Observable that emits the current user object. Updates automatically when user logs in or out.

**Example:**
```typescript
this.authService.currentUser$.subscribe(user => {
  if (user) {
    console.log('Current user:', user);
  }
});
```

### `isAuthenticated$: Observable<boolean>`

Observable that emits authentication status. Updates automatically when user logs in or out.

**Example:**
```typescript
this.authService.isAuthenticated$.subscribe(isAuth => {
  console.log('Is authenticated:', isAuth);
});
```

## HTTP Interceptor

The `AuthInterceptor` automatically adds the Authorization header to all HTTP requests:

```
Authorization: Bearer <token>
```

**Features:**
- Automatically adds token to all requests
- Handles 401 errors (token expired) by logging out user
- Handles 403 errors (forbidden) by redirecting to appropriate page

## Token Storage

- **Storage Location:** localStorage
- **Token Key:** `auth_token`
- **User Key:** `current_user`

## Usage Example

```typescript
import { Component } from '@angular/core';
import { AuthService } from './shared/services/auth.service';
import { UserRole } from './shared/models/user.model';

@Component({...})
export class MyComponent {
  constructor(private authService: AuthService) {}

  checkAuth() {
    if (this.authService.isLoggedIn()) {
      const role = this.authService.getRole();
      const user = this.authService.getCurrentUser();
      console.log('Logged in as:', user?.name, 'Role:', role);
    }
  }

  logout() {
    this.authService.logout();
  }
}
```

