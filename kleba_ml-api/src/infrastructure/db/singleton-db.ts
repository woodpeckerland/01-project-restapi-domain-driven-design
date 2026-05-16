import "dotenv/config";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql/node";
import { Logger } from "../../shared/utils/logger";
import { DatabaseError } from "../errors/infrastructure-errors";

const logger = new Logger("SingletonDB");

// Create and configure a single libSQL client instance for the entire application.
// This ensures connection reuse and avoids overhead from repeatedly opening/closing clients.
export const client = createClient({
  url: process.env.DB_URL!, // Connection URL for the libSQL/Turso database.
  authToken: process.env.DB_AUTH_TOKEN, // Optional authentication token.
});

// Create a single Drizzle ORM instance bound to the libSQL client.
// This instance is shared across repositories and use cases.
export const db = drizzle(client);
export type Database = typeof db;

// Optional helper for graceful application shutdown.
// Ensures the underlying libSQL client is properly closed and errors are logged.
export async function closeDb(): Promise<void> {
  try {
    if (client) {
      await client.close();
      logger.debug("Database client closed successfully");
    }
  } catch (err: any) {
    // Log underlying error details and throw an infrastructure-specific error.
    logger.error("Failed to close database client", err);
    throw new DatabaseError("Database shutdown failed");
  }
}
