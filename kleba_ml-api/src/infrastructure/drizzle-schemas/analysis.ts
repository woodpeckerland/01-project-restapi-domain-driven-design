import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { project } from "./project";

// Drizzle ORM schema for the "analysis" table.
// Represents an Analysis domain entity stored in SQLite.
export const analysis = sqliteTable("analysis", {
  // Auto-incrementing primary key managed by SQLite.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for cross-system tracking and event correlation.
  uuid: text("uuid").notNull().unique(),

  // Human-readable analysis name.
  name: text("name").notNull(),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking the analysis to its parent project.
  // Cascade delete ensures analyses are removed when the parent project is deleted.
  projectId: integer("project_id")
    .notNull()
    .references(() => project.id, {
      onDelete: "cascade",
    }),
});
