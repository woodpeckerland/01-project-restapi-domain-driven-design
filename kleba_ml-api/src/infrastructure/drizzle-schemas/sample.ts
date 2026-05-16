import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { material } from "./material";
import { glue } from "./glue";
import { lamination } from "./lamination";
import { coating } from "./coating";

// Drizzle ORM schema for the "sample" table.
// Represents a physical test sample, including its material composition,
// optional layers, and structural metadata.
export const sample = sqliteTable("sample", {
  // Auto-incrementing primary key.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // Globally unique identifier used for event sourcing and tracking.
  uuid: text("uuid").notNull().unique(),

  // Human-readable sample name.
  name: text("name").notNull(),

  // Optional manufacturer of the sample.
  manufacturer: text("manufacturer"),

  // Optional descriptive text.
  description: text("description"),

  // Whether the sample is bent; stored as SQLite boolean (0/1).
  isBent: integer("is_bent", { mode: "boolean" }).notNull().default(false),

  // Timestamp of entity creation in seconds.
  // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
  // Default uses SQLite strftime to generate the current time.
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(strftime('%s','now'))`),

  // Base material — required.
  // Restrict delete prevents deleting a material used by existing samples.
  materialId: integer("material_id")
    .notNull()
    .references(() => material.id, { onDelete: "restrict" }),

  // Glue applied to the sample — required.
  // Restrict delete ensures data integrity across dependent samples.
  glueId: integer("glue_id")
    .notNull()
    .references(() => glue.id, { onDelete: "restrict" }),

  // Optional lamination layer.
  // If the lamination is removed, the sample is preserved but loses that relation.
  laminationId: integer("lamination_id").references(() => lamination.id, {
    onDelete: "set null",
  }),

  // Optional coating layer.
  // Cascade would not be appropriate — set null maintains sample integrity.
  coatingId: integer("coating_id").references(() => coating.id, {
    onDelete: "set null",
  }),
});
