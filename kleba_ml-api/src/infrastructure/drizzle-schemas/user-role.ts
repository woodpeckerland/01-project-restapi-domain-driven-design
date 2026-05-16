import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { role } from "./role";

// Drizzle ORM schema for the "user_role" table.
// Represents a many-to-many association between users and roles.
// Used for access control and authorization management.
export const userRole = sqliteTable("user_role", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event sourcing and audit correlation.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade delete ensures cleanup when a user is removed.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the role.
  // Cascade ensures role mappings disappear when the role is deleted.
  roleId: integer("role_id")
    .notNull()
    .references(() => role.id, { onDelete: "cascade" }),
});
