import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Drizzle ORM schema for the "fracture" table.
// Represents a fracture type detected or annotated in the analysis workflow.
export const fracture = sqliteTable("fracture", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier used for event sourcing and cross-system tracking.
  uuid: text("uuid").notNull().unique(),

  // Required fracture type label (e.g., "Cohesive", "Adhesive").
  type: text("type").notNull(),

  // Optional descriptive metadata about the fracture type.
  description: text("description"),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),
});
