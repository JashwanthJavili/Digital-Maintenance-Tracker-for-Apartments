import morgan from 'morgan';
import { Request, Response } from 'express';

// Custom token for request ID
morgan.token('id', (req: Request) => {
  return (req as any).id || '-';
});

// Custom format
const logFormat = ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" - :response-time ms';

// Development logger
export const devLogger = morgan('dev');

// Production logger
export const prodLogger = morgan(logFormat, {
  skip: (_req: Request, res: Response) => {
    return res.statusCode < 400;
  },
});

// Combined logger
export const logger = process.env.NODE_ENV === 'production' ? prodLogger : devLogger;

// Custom logger utility
export const logInfo = (message: string, ...args: any[]): void => {
  console.log(`[INFO] ${new Date().toISOString()} - ${message}`, ...args);
};

export const logError = (message: string, error?: Error | unknown): void => {
  console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
};

export const logWarning = (message: string, ...args: any[]): void => {
  console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, ...args);
};

export default logger;

