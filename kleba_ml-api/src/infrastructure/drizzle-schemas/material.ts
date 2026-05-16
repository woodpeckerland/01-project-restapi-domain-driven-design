import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "material" table.
// Represents a base material used in sample construction, following the MaterialComponent model.
export const material = sqliteTable("material", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event tracking and cross-system correlation.
  uuid: text("uuid").notNull().unique(),

  // Required material type (e.g., "Steel", "Aluminum", "Polymer").
  type: text("type").notNull(),

  // Optional manufacturer name for documentation.
  manufacturer: text("manufacturer"),

  // Optional descriptive metadata about the material.
  description: text("description"),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
