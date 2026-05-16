import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "team" table.
// Represents an organizational team to which users can belong.
export const team = sqliteTable("team", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier used for audit logging and event correlation.
  uuid: text("uuid").notNull().unique(),

  // Required name of the team.
  name: text("name").notNull(),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
