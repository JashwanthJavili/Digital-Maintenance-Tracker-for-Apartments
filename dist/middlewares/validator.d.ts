import { Request, Response, NextFunction } from 'express';
/**
 * Validation middleware factory
 * Creates a middleware function that validates request body against a schema
 */
export declare const validate: (schema: {
    body?: (data: any) => {
        isValid: boolean;
        errors?: string[];
    };
    params?: (data: any) => {
        isValid: boolean;
        errors?: string[];
    };
    query?: (data: any) => {
        isValid: boolean;
        errors?: string[];
    };
}) => (req: Request, _res: Response, next: NextFunction) => void;
/**
 * Common validation helpers
 */
export declare const validators: {
    required: (_field: string, value: any) => boolean;
    isString: (value: any) => boolean;
    isNumber: (value: any) => boolean;
    isEmail: (value: string) => boolean;
    minLength: (value: string, min: number) => boolean;
    maxLength: (value: string, max: number) => boolean;
};
//# sourceMappingURL=validator.d.ts.map