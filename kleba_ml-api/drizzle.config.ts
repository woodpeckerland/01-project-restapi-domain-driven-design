import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Drizzle configuration used for generating and running database migrations.
// Points to the schema definitions and sets up the SQLite database connection.
export default defineConfig({
  // Directory where Drizzle will output generated SQL migration files.
  out: "./drizzle",

  // Path to the TypeScript schema definitions used to infer the DB structure.
  schema: "./src/infrastructure/drizzle-schemas",

  // Specifies the target database engine.
  dialect: "sqlite",

  // Connection details for the SQLite-compatible database (e.g., Turso).
  dbCredentials: {
    url: process.env.DB_URL!, // Loaded via dotenv during CLI execution.
  },
});
