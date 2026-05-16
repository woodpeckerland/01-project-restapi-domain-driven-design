import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

// Drizzle ORM schema for the "event" table.
// Stores domain events emitted by BusinessObject operations (create, update, delete).
// Used for audit logging, replayability, and historical inspection of aggregate changes.
export const event = sqliteTable("event", {
  // Auto-incrementing primary key for physical ordering.
  id: integer("id").primaryKey({ autoIncrement: true }),

  // ID of the aggregate (entity or value object) this event belongs to.
  // Stored as text to support UUID-based aggregates.
  aggregateId: text("aggregate_id").notNull(),

  // Name of the event type (e.g., "UserUpdated", "SampleCreated").
  type: text("type").notNull(),

  // Timestamp of when the event occurred (epoch seconds).
  // Drizzle maps it according to the selected timestamp mode.
  timestamp: integer("timestamp", { mode: "timestamp" }).notNull(),

  // Serialized JSON payload describing the event-specific data (before/after diff, etc.).
  payload: text("payload").notNull(),

  // Optional JSON-encoded metadata (e.g., userId, IP address, audit context).
  metadata: text("metadata"),
});
