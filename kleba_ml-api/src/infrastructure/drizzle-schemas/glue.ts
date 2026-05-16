import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "glue" table.
// Represents an adhesive material used as part of a sample's construction.
export const glue = sqliteTable("glue", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event tracking and cross-system correlation.
  uuid: text("uuid").notNull().unique(),

  // Required type label for the glue (e.g., “Epoxy”, “Polyurethane”).
  type: text("type").notNull(),

  // Optional manufacturer information for traceability.
  manufacturer: text("manufacturer"),

  // Optional descriptive metadata about the adhesive.
  description: text("description"),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
