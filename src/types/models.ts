// User Role Enum
export enum UserRole {
  RESIDENT = 'Resident',
  TECHNICIAN = 'Technician',
  ADMIN = 'Admin',
}

// Request Status Enum
export enum RequestStatus {
  NEW = 'New',
  ASSIGNED = 'Assigned',
  IN_PROGRESS = 'In-Progress',
  RESOLVED = 'Resolved',
}

// User Model Types
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  contact_info: string;
  password?: string; // Optional, excluded from responses
  created_at: Date;
}

export interface UserCreateInput {
  name: string;
  role: UserRole;
  contact_info: string;
  password: string;
}

export interface UserWithPassword extends User {
  password: string;
}

export interface UserUpdateInput {
  name?: string;
  role?: UserRole;
  contact_info?: string;
}

// Request Model Types
export interface Request {
  id: number;
  resident_id: number;
  technician_id: number | null;
  category: string;
  description: string;
  media: string | null;
  status: RequestStatus;
  feedback_rating: number | null;
  feedback_comment: string | null;
  created_at: Date;
}

export interface RequestCreateInput {
  resident_id: number;
  technician_id?: number | null;
  category: string;
  description: string;
  media?: string | null;
  status?: RequestStatus;
  feedback_rating?: number | null;
  feedback_comment?: string | null;
}

export interface RequestUpdateInput {
  technician_id?: number | null;
  category?: string;
  description?: string;
  media?: string | null;
  status?: RequestStatus;
  feedback_rating?: number | null;
  feedback_comment?: string | null;
}

// Request with User details (for joins)
export interface RequestWithUsers extends Request {
  resident?: User;
  technician?: User | null;
}

