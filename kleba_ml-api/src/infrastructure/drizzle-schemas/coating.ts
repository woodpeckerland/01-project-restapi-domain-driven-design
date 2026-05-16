import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "coating" table.
// Represents a material component describing a coating used in sample construction.
export const coating = sqliteTable("coating", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for tracking, correlation and event sourcing.
  uuid: text("uuid").notNull().unique(),

  // Functional coating type (e.g., primer, surface film).
  type: text("type").notNull(),

  // Optional manufacturer information.
  manufacturer: text("manufacturer"),

  // Optional free-text description or metadata.
  description: text("description"),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
