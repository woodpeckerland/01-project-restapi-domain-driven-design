import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { team } from "./team";

// Drizzle ORM schema for the "user" table.
// Represents an application user, including authentication data
// and an optional team assignment.
export const user = sqliteTable("user", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier used for event sourcing, audit tracking, and correlation across systems.
  uuid: text("uuid").notNull().unique(),

  // Basic identity information.
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),

  // Username used for login or display; must be unique.
  userName: text("user_name").notNull().unique(),

  // Unique email address used for authentication or contact.
  email: text("email").notNull().unique(),

  // Hashed password, never stored in plain form.
  passwordHash: text("password_hash").notNull(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Optional team assignment.
  // set null ensures that a team can be removed without deleting its users.
  teamId: integer("team_id").references(() => team.id, {
    onDelete: "set null",
  }),
});
