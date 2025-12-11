import { User, UserCreateInput, UserUpdateInput, UserRole } from '../types/models';
export declare class UserModel {
    /**
     * Get all users
     */
    static findAll(): Promise<User[]>;
    /**
     * Get user by ID
     */
    static findById(id: number): Promise<User | null>;
    /**
     * Find user by email
     */
    static findByEmail(email: string): Promise<User | null>;
    /**
     * Get users by role
     */
    static findByRole(role: UserRole): Promise<User[]>;
    /**
     * Create a new user
     */
    static create(data: UserCreateInput): Promise<User>;
    /**
     * Update a user
     */
    static update(id: number, data: UserUpdateInput): Promise<User | null>;
    /**
     * Delete a user
     */
    static delete(id: number): Promise<boolean>;
    /**
     * Check if user exists
     */
    static exists(id: number): Promise<boolean>;
}
//# sourceMappingURL=User.model.d.ts.map