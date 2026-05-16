import type { Database } from "../../infrastructure/db/singleton-db";
import { DomainEventStore } from "@gfai/atlas-data";

// Extends the Express Request type so middleware can attach
// the database connection and event store instance per incoming request.
declare global {
  namespace Express {
    interface Request {
      dbConnection?: Database; // Drizzle database instance injected by middleware
      eventStore?: DomainEventStore; // Event store instance used by use cases and repositories
    }
  }
}

export {};
