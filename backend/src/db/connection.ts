import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres"
import { Pool } from "pg";
import DrizzleConnectionError from "../errors/DrizzleConnectionError";

export default class DrizzleConnection {
    private static connection: DrizzleConnection | null = null
    private db: NodePgDatabase<Record<string, never>> & { $client: Pool }

    private constructor() {
        if (!process.env.DB_URL)
            throw new DrizzleConnectionError("URL do banco de dados inexistente, verifique .env e variáveis de ambiente.")
        this.db = drizzle(process.env.DB_URL)
    }

    public static getInstance(): DrizzleConnection {
        if (!this.connection)
            this.connection = new DrizzleConnection()
        return this.connection
    }

    public getConnection() {
        return this.db
    }
}