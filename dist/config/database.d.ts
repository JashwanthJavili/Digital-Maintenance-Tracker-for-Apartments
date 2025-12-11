import mysql from 'mysql2/promise';
declare const pool: mysql.Pool;
export declare const testConnection: () => Promise<void>;
export declare const getConnection: () => Promise<mysql.PoolConnection>;
export declare const executeQuery: <T = any>(query: string, params?: any[]) => Promise<T>;
export declare const closePool: () => Promise<void>;
export default pool;
//# sourceMappingURL=database.d.ts.map