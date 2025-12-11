import { AsyncHandler } from '../types';
export declare class AuthController {
    /**
     * Register a new user
     * POST /auth/register
     */
    static register: AsyncHandler;
    /**
     * Login user
     * POST /auth/login
     */
    static login: AsyncHandler;
    /**
     * Get current user profile
     * GET /auth/me
     */
    static getMe: AsyncHandler;
}
//# sourceMappingURL=auth.controller.d.ts.map