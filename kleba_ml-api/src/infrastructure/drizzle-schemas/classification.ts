import { sqliteTable, integer, text, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { fracture } from "./fracture";
import { segmentation } from "./segmentation";

// Drizzle ORM schema for the "classification" table.
// Stores ML-based classification results linking a segmentation to a fracture type.
export const classification = sqliteTable("classification", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for tracking and event sourcing.
  uuid: text("uuid").notNull().unique(),

  // Match confidence in percentage, as a floating-point number.
  percentageMatch: real("percentage_match").notNull(),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Optional reference to a manually assigned or derived fracture.
  // "SET NULL" ensures classification remains valid if the fracture entry is deleted.
  fractureId: integer("fracture_id").references(() => fracture.id, {
    onDelete: "set null",
  }),

  // A classification always belongs to a segmentation.
  // Cascade deletion removes classifications when the corresponding segmentation is removed.
  segmentationId: integer("segmentation_id")
    .notNull()
    .references(() => segmentation.id, {
      onDelete: "cascade",
    }),
});
