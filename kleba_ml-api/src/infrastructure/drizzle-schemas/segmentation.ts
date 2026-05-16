import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { regionOfInterest } from "./region-of-interest";

// Drizzle ORM schema for the "segmentation" table.
// Represents the machine-generated or manually created segmentation of a Region of Interest (ROI).
// Stores raster, vector, and JSON-based representations.
export const segmentation = sqliteTable("segmentation", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event sourcing and traceability.
  uuid: text("uuid").notNull().unique(),

  // URL pointing to the rendered segmentation mask (bitmap format).
  imgUrl: text("img_url").notNull(),

  // Optional vectorized segmentation output (e.g. contours or path-based masks).
  svgUrl: text("svg_url"),

  // JSON payload representing structured segmentation data (e.g. polygons, masks, metadata).
  jsonUrl: text("json_url").notNull(),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the Region of Interest used as the basis for segmentation.
  // Cascade delete ensures segmentation results are removed if the ROI is deleted.
  regionOfInterestId: integer("region_of_interest_id")
    .notNull()
    .references(() => regionOfInterest.id, {
      onDelete: "cascade",
    }),
});
