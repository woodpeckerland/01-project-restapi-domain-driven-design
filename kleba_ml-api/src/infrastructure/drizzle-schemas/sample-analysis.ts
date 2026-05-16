import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { sample } from "./sample";
import { analysis } from "./analysis";

// Drizzle ORM schema for the "sample_analysis" table.
// Represents a link between a Sample and an Analysis.
// Used to record which samples were used in or produced by a specific analysis.
export const sampleAnalysis = sqliteTable("sample_analysis", {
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

  // Foreign key linking to the Sample entity.
  sampleId: integer("sample_id")
    .notNull()
    .references(() => sample.id),

  // Foreign key linking to the Analysis entity.
  analysisId: integer("analysis_id")
    .notNull()
    .references(() => analysis.id),
});
