import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { sample } from "./sample";

// Drizzle ORM schema for the "user_sample" table.
// Represents a link between a user and a sample,
// typically used to grant access, track ownership, or record collaboration.
export const userSample = sqliteTable("user_sample", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event sourcing, audit logs, and correlation.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade ensures all mappings are removed when a user is deleted.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the sample.
  // Cascade delete ensures integrity when samples are removed.
  sampleId: integer("sample_id")
    .notNull()
    .references(() => sample.id, { onDelete: "cascade" }),
});
