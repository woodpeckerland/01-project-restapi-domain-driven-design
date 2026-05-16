import { BaseEntity } from "@gfai/atlas-core";

// Base interface for value objects that are persisted similarly to entities.
// Extends Atlas-Core's BaseEntity to integrate with the BusinessObject lifecycle
// and event-sourced persistence strategy used across the application.
export interface DomainValueObject extends BaseEntity {
  // Optional numeric database identifier, assigned by the persistence layer.
  id?: number;

  // Globally unique identifier used for tracking, correlation, and auditing.
  uuid: string;

  // Timestamp marking when this value object was created.
  createdAt: Date;
}
