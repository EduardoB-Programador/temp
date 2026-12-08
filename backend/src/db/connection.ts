import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres"
import type { Pool } from "pg";

export default class DrizzleConnection {
    private static connection: DrizzleConnection | null = null
    private db: NodePgDatabase<Record<string, never>> & {$client: Pool}

    private constructor() {
        if (!process.env.DB_URL)
            throw new Error()
        this.db = drizzle(process.env.DB_URL)
    }

    public static getInstance(): DrizzleConnection {
        if (!this.connection)
            this.connection = new DrizzleConnection()
        return this.connection
    }
}