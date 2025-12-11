export enum UserRole {
  RESIDENT = 'Resident',
  TECHNICIAN = 'Technician',
  ADMIN = 'Admin'
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  contact_info: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}

