import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { segmentation } from "./segmentation";

// Drizzle ORM schema for the "user_segmentation" table.
// Represents a link between a user and a segmentation result.
// Useful for access control, audit logging, and collaborative workflows.
export const userSegmentation = sqliteTable("user_segmentation", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event sourcing and cross-system correlation.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade ensures cleanup when a user is removed.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the segmentation.
  // Cascade ensures related access entries are removed when a segmentation is deleted.
  segmentationId: integer("segmentation_id")
    .notNull()
    .references(() => segmentation.id, { onDelete: "cascade" }),
});
