import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { analysis } from "./analysis";

// Drizzle ORM schema for the "user_analysis" table.
// Represents a link between a user and an analysis,
// typically used for permissions, ownership, or collaboration tracking.
export const userAnalysis = sqliteTable("user_analysis", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event tracking and correlation.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade delete removes access links when the user is deleted.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the analysis.
  // Cascade delete ensures related access entries are removed if an analysis is deleted.
  analysisId: integer("analysis_id")
    .notNull()
    .references(() => analysis.id, { onDelete: "cascade" }),
});
