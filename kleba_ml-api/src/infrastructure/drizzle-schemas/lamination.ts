import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "lamination" table.
// Represents a lamination layer used in sample construction, following the MaterialComponent structure.
export const lamination = sqliteTable("lamination", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for tracking and event sourcing.
  uuid: text("uuid").notNull().unique(),

  // Required lamination type (e.g., "Film", "Foil", "Composite Layer").
  type: text("type").notNull(),

  // Optional manufacturer name for documentation or traceability.
  manufacturer: text("manufacturer"),

  // Optional descriptive metadata about the lamination layer.
  description: text("description"),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
