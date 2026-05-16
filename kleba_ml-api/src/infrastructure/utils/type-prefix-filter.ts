import { DomainEventStore, DomainEvent } from "@gfai/atlas-data";
import { EventStoreError } from "../../infrastructure/errors/infrastructure-errors";

// Utility function for retrieving events whose `type` begins with a specific prefix.
// Used to group event histories (e.g., "AnalysisCreated", "AnalysisUpdated") under a domain entity.
export async function getEventsByTypePrefix<T>(
  eventStore: DomainEventStore,
  aggregateId: number | undefined,
  typePrefix: string
): Promise<DomainEvent<T>[]> {
  // Guard clause for invalid aggregate ID.
  if (aggregateId === undefined) {
    throw new EventStoreError(
      `Cannot fetch events: aggregateId is undefined for "${typePrefix}"`
    );
  }

  // Load all events for the aggregate.
  const allEvents = await eventStore.getEventsByAggregateId<T>(aggregateId);

  // Filter by event type prefix, e.g. "Analysis", "User", etc.
  const filtered = allEvents.filter((e) => e.type.startsWith(typePrefix));

  // If no events match the prefix, return a meaningful infrastructure-level error.
  if (filtered.length === 0) {
    throw new EventStoreError(
      `No events found for ${typePrefix} with aggregateId ${aggregateId}`
    );
  }

  return filtered;
}
