import { UserRole } from './models';
export interface JWTPayload {
    userId: number;
    role: UserRole;
    email?: string;
}
export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    contact_info: string;
}
export interface LoginRequest {
    email: string;
    password: string;
}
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
//# sourceMappingURL=auth.d.ts.map