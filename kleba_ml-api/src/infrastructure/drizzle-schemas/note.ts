import { sqliteTable, integer, text, check } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { project } from "./project";
import { analysis } from "./analysis";
import { sample } from "./sample";

// Drizzle ORM schema for the "note" table.
// Represents a user-created note that must be associated with exactly one domain entity:
// project OR analysis OR sample.
export const note = sqliteTable(
  "note",
  {
    // Auto-incrementing primary key.
    id: integer("id").primaryKey({ autoIncrement: true }),

    // Globally unique identifier used for event sourcing and correlation.
    uuid: text("uuid").notNull().unique(),

    // Required human-readable title of the note.
    title: text("title").notNull(),

    // Optional content text.
    content: text("content"),

    // Visibility flag; stored as SQLite boolean (0/1).
    isPrivate: integer("is_private", { mode: "boolean" }).default(true),

    // Timestamp of entity creation in seconds.
    // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
    // Default uses SQLite strftime to generate the current time.
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(strftime('%s','now'))`),

    // Optional references — but exactly one must be present (enforced via table constraint).
    projectId: integer("project_id").references(() => project.id, {
      onDelete: "set null", // Note persists even if the parent is removed
    }),
    analysisId: integer("analysis_id").references(() => analysis.id, {
      onDelete: "set null",
    }),
    sampleId: integer("sample_id").references(() => sample.id, {
      onDelete: "set null",
    }),
  },

  // Table-level constraint ensuring business rule:
  // A note must be linked to exactly ONE of: project OR analysis OR sample.
  (table) => [
    check(
      "only_one_fk",
      sql`
        (
          (${table.projectId} IS NOT NULL AND ${table.analysisId} IS NULL AND ${table.sampleId} IS NULL)
          OR
          (${table.projectId} IS NULL AND ${table.analysisId} IS NOT NULL AND ${table.sampleId} IS NULL)
          OR
          (${table.projectId} IS NULL AND ${table.analysisId} IS NULL AND ${table.sampleId} IS NOT NULL)
        )
      `
    ),
  ]
);
