import { User, UserWithPassword } from '../types/models';
import { RegisterRequest, LoginRequest, JWTPayload } from '../types/auth';
export declare class AuthService {
    /**
     * Hash password using bcrypt
     */
    static hashPassword(password: string): Promise<string>;
    /**
     * Compare password with hash
     */
    static comparePassword(password: string, hash: string): Promise<boolean>;
    /**
     * Generate JWT token
     */
    static generateToken(payload: JWTPayload): string;
    /**
     * Verify JWT token
     */
    static verifyToken(token: string): JWTPayload;
    /**
     * Find user by email (exact match)
     */
    static findByEmailExact(email: string): Promise<UserWithPassword | null>;
    /**
     * Register a new user
     */
    static register(data: RegisterRequest): Promise<{
        user: User;
        token: string;
    }>;
    /**
     * Login user
     */
    static login(data: LoginRequest): Promise<{
        user: User;
        token: string;
    }>;
}
//# sourceMappingURL=auth.service.d.ts.map