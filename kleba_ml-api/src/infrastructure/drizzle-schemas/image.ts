import { sql } from "drizzle-orm";
import {
  sqliteTable,
  integer,
  text,
  check,
  unique,
} from "drizzle-orm/sqlite-core";
import { sample } from "./sample";

// Drizzle ORM schema for the "image" table.
// Represents an image belonging to a sample, including file metadata and domain constraints.
export const image = sqliteTable(
  "image",
  {
    // Auto-incrementing primary key.
    id: integer("id").primaryKey({ autoIncrement: true }),

    // Globally unique identifier for tracking, correlation and event sourcing.
    uuid: text("uuid").notNull().unique(),

    // Human-readable name for the image.
    name: text("name").notNull(),

    // URL where the image is stored.
    imgUrl: text("img_url").notNull(),

    // Image pair number: each sample has exactly two images that must be 1 or 2.
    pairNumber: integer("pair_number").notNull(),

    // Indicates whether this is part "A" or "B" of the sample pair.
    partDesignation: text("part_designation").notNull(),

    // Timestamp of entity creation in seconds.
    // Stored as an integer but converted by Drizzle according to the "timestamp" mode.
    // Default uses SQLite strftime to generate the current time.
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(strftime('%s','now'))`),

    // Foreign key linking the image to its owning sample.
    // Cascade delete ensures images are removed when their sample is deleted.
    sampleId: integer("sample_id")
      .notNull()
      .references(() => sample.id, {
        onDelete: "cascade",
      }),
  },

  // Table-level constraints enforcing domain rules.
  (table) => [
    // Ensure pairNumber is either 1 or 2.
    check(
      "pair_number_check",
      sql`${table.pairNumber} > 0 AND ${table.pairNumber} <= 2`
    ),

    // Ensure partDesignation is either 'A' or 'B'.
    check(
      "part_designation_check",
      sql`${table.partDesignation} IN ('A', 'B')`
    ),

    // A sample cannot have two images with the same part designation.
    // Enforces uniqueness of (sampleId, partDesignation).
    unique("unique_sample_part").on(table.sampleId, table.partDesignation),
  ]
);
