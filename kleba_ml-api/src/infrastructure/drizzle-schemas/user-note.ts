import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { note } from "./note";

// Drizzle ORM schema for the "user_note" table.
// Represents an association between a user and a note.
// Used to track ownership, visibility, or collaboration relationships.
export const userNote = sqliteTable("user_note", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier to support event sourcing and cross-system correlation.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade delete ensures that when a user is removed,
  // all their user-note relationships are cleaned up.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the note.
  // Cascade ensures that if a note is deleted,
  // related access records are also removed.
  noteId: integer("note_id")
    .notNull()
    .references(() => note.id, { onDelete: "cascade" }),
});
