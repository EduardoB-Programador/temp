import { defineConfig } from "drizzle-kit"
import DrizzleConnectionError from "./src/errors/DrizzleConnectionError"

if (!process.env.DB_URL)
    throw new DrizzleConnectionError("URL do banco de dados inexistente, verifique .env e variáveis de ambiente.")

export default defineConfig({
    dialect: "postgresql",
    out: "./drizzle/",
    schema: "./src/db/schemas.ts",
    dbCredentials: {
        url: process.env.DB_URL
    }
})