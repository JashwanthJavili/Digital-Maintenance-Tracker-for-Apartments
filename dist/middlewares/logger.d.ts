import { Request, Response } from 'express';
export declare const devLogger: (req: import("http").IncomingMessage, res: import("http").ServerResponse<import("http").IncomingMessage>, callback: (err?: Error) => void) => void;
export declare const prodLogger: (req: Request<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>, res: Response<any, Record<string, any>>, callback: (err?: Error) => void) => void;
export declare const logger: (req: Request<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>, res: Response<any, Record<string, any>>, callback: (err?: Error) => void) => void;
export declare const logInfo: (message: string, ...args: any[]) => void;
export declare const logError: (message: string, error?: Error | unknown) => void;
export declare const logWarning: (message: string, ...args: any[]) => void;
export default logger;
//# sourceMappingURL=logger.d.ts.map