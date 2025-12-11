import { UserRole } from './models';

// JWT Payload
export interface JWTPayload {
  userId: number;
  role: UserRole;
  email?: string;
}

// Register Request
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  contact_info: string;
}

// Login Request
export interface LoginRequest {
  email: string;
  password: string;
}

// Auth Response
export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: number;
    name: string;
    role: UserRole;
    contact_info: string;
  };
}

