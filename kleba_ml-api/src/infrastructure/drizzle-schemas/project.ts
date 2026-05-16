import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "project" table.
// Represents a project container that groups analyses and associated entities.
export const project = sqliteTable("project", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier used for tracking, audit logging, and event sourcing.
  uuid: text("uuid").notNull().unique(),

  // Required human-readable project name.
  name: text("name").notNull(),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
