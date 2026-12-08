import { defineConfig } from "drizzle-kit"

if (!process.env.DB_URL)
    throw new Error()

export default defineConfig({
    dialect: "postgresql",
    out: "./drizzle/",
    schema: "./src/db/schemas.ts",
    dbCredentials: {
        url: process.env.DB_URL
    }
})