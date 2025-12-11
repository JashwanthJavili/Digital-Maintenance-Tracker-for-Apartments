import { Request, Response, NextFunction } from 'express';
export interface CustomError extends Error {
    statusCode?: number;
    status?: string;
    isOperational?: boolean;
    code?: string | number;
    errno?: number;
    sqlState?: string;
    sqlMessage?: string;
    errors?: ValidationError[];
}
export interface ValidationError {
    field: string;
    message: string;
    value?: any;
}
export interface DatabaseError extends Error {
    code?: string;
    errno?: number;
    sqlState?: string;
    sqlMessage?: string;
}
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}
export interface RequestWithUser extends Request {
    user?: {
        id: number;
        email: string;
        role?: string;
    };
}
export type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=index.d.ts.map