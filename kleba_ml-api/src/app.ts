import express, { json, urlencoded } from "express";
import swaggerUi from "swagger-ui-express";
import path from "path";
import routes from "./presentation/routes";
import fs from "fs";

import { fileURLToPath } from "url";
import { attachDatabase } from "./presentation/middleware/attach-db-middleware";
import { attachEventStore } from "./presentation/middleware/attach-eventstore-middleware";
import { errorHandler } from "./presentation/middleware/error-handler-middleware";
import { swaggerDocument } from "./presentation/swagger";

// Resolve __dirname for ESM environments.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  // Register body parsers for JSON and URL-encoded data.
  app.use(json());
  app.use(urlencoded({ extended: false }));

  // Attach shared request-scoped resources (DB + EventStore).
  app.use(attachDatabase);
  app.use(attachEventStore);

  // Expose Swagger UI for API documentation.
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  // Serve static files used by the ML demonstrator.
  const dataPath = path.resolve(__dirname, "../../kleba_ml-data");
  console.log("Serving static files from:", dataPath);

  // Simple runtime check to verify that expected static assets exist.
  const testFile = path.join(dataPath, "png/f1.png");
  console.log("Test file exists:", fs.existsSync(testFile));

  app.use("/data", express.static(dataPath));

  // Register application routes.
  routes(app);

  // Global error-handling middleware for API responses.
  app.use(errorHandler);

  return app;
}
