import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { project } from "./project";

// Drizzle ORM schema for the "user_project" table.
// Represents an association between a user and a project,
// commonly used for access control, ownership, or collaboration rights.
export const userProject = sqliteTable("user_project", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event sourcing and traceability.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade delete ensures that removing a user automatically removes all their project links.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the project.
  // Cascade ensures that if a project is deleted, related user associations are removed.
  projectId: integer("project_id")
    .notNull()
    .references(() => project.id, { onDelete: "cascade" }),
});
