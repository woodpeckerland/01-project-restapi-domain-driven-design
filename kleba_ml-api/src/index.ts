import "dotenv/config";
import { createApp } from "./app";
import { db } from "./infrastructure/db/singleton-db";
import { user } from "./infrastructure/drizzle-schemas/user";
import { Logger } from "./shared/utils/logger";

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const app = createApp();
const logger = new Logger("index.ts");

// Entry point responsible for initializing the application,
// verifying infrastructure readiness, and starting the HTTP server.
async function startServer() {
  try {
    // Simple connectivity check to ensure the database is accessible before startup.
    await db.select().from(user).limit(1).all();
    logger.info(`Database connection successful`);

    // Start Express server and log available resources.
    app.listen(PORT, () => {
      logger.info(`Server running at http://localhost:${PORT}`);
      logger.info(`Static files at http://localhost:${PORT}/data`);
      logger.info(`Swagger UI at http://localhost:${PORT}/api-docs`);
    });
  } catch (err) {
    // Logs the failure and terminates the process to avoid running in an invalid state.
    logger.error("Server failed to start:", err);
    process.exit(1);
  }
}

startServer();
