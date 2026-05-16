import { DomainEventStore, DomainEvent } from "@gfai/atlas-data";
import { event as eventTable } from "../../infrastructure/drizzle-schemas/event";
import { eq, asc } from "drizzle-orm";
import { db } from "../../infrastructure/db/singleton-db";
import {
  DomainNotFoundError,
  DomainValidationError,
} from "../../domain/errors/domain-errors";

// Concrete implementation of the Atlas DomainEventStore interface.
// Persists and retrieves domain events using Drizzle + SQLite.
export class EventStore implements DomainEventStore {
  // Shared database instance (singleton) injected via module import.
  private database = db;

  // Persist a single domain event to the event table.
  async saveEvent<T>(event: DomainEvent<T>): Promise<void> {
    if (!event.aggregateId) {
      // Business rule: every event must be tied to a specific aggregate.
      throw new DomainValidationError(
        "Cannot save event: aggregateId is undefined"
      );
    }

    await this.database.insert(eventTable).values({
      aggregateId: String(event.aggregateId), // Store as string for flexibility (UUIDs, numeric IDs, etc.).
      type: event.type,
      timestamp: event.timestamp,
      payload: JSON.stringify(event.payload),
      metadata: JSON.stringify(event.metadata ?? {}),
    });
  }

  // Load all events for a given aggregate, ordered by timestamp ascending.
  async getEventsByAggregateId<T>(
    aggregateId: string | number | undefined
  ): Promise<DomainEvent<T>[]> {
    if (aggregateId === undefined) {
      // Guard against invalid queries early.
      throw new DomainValidationError(
        "Cannot fetch events: aggregateId is undefined"
      );
    }

    const result = await this.database
      .select()
      .from(eventTable)
      .where(eq(eventTable.aggregateId, String(aggregateId)))
      .orderBy(asc(eventTable.timestamp));

    if (result.length === 0) {
      // Signal to the caller that there is no event history for this aggregate.
      throw new DomainNotFoundError(
        `No events found for aggregateId ${aggregateId}`
      );
    }

    // Map raw DB rows back into DomainEvent objects.
    return result.map((r) => ({
      id: r.id,
      aggregateId: r.aggregateId,
      type: r.type,
      timestamp: new Date(r.timestamp),
      payload: JSON.parse(r.payload as string),
      metadata: JSON.parse((r.metadata ?? "{}") as string),
    })) as DomainEvent<T>[];
  }
}
