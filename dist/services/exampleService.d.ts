export interface ExampleData {
    id?: number;
    name: string;
    description?: string;
    created_at?: Date;
}
export declare class ExampleService {
    /**
     * Get all examples
     */
    static getAll(): Promise<ExampleData[]>;
    /**
     * Get example by ID
     */
    static getById(id: number): Promise<ExampleData | null>;
    /**
     * Create a new example
     */
    static create(data: Omit<ExampleData, 'id' | 'created_at'>): Promise<ExampleData>;
    /**
     * Update an example
     */
    static update(id: number, data: Partial<ExampleData>): Promise<ExampleData | null>;
    /**
     * Delete an example
     */
    static delete(id: number): Promise<boolean>;
}
//# sourceMappingURL=exampleService.d.ts.map