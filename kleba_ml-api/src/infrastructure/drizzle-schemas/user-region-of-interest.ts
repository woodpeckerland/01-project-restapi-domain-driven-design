import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./user";
import { regionOfInterest } from "./region-of-interest";

// Drizzle ORM schema for the "user_region_of_interest" table.
// Represents a link between a user and a Region of Interest (ROI).
// Used to manage access, ownership, or collaborative annotation rights.
export const userRegionOfInterest = sqliteTable("user_region_of_interest", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier for event sourcing and correlation.
  uuid: text("uuid").notNull().unique(),

  // Timestamp of value-object creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Foreign key linking to the user.
  // Cascade delete ensures that removing the user clears all associated ROI links.
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  // Foreign key linking to the Region of Interest.
  // Cascade ensures that if an ROI is deleted, related user-mapping records are removed.
  regionOfInterestId: integer("region_of_interest_id")
    .notNull()
    .references(() => regionOfInterest.id, { onDelete: "cascade" }),
});
