import { BaseEntity } from "@gfai/atlas-core";

// Base interface for all persisted domain entities in the application.
// Extends Atlas-Core's BaseEntity to integrate with the BusinessObject lifecycle,
// event handling, and repository abstractions.
export interface DomainEntity extends BaseEntity {
  // Optional numeric database identifier, assigned by the persistence layer.
  id?: number;

  // Globally unique identifier used for cross-system tracking and event correlation.
  uuid: string;

  // Timestamp indicating when the entity was originally created.
  createdAt: Date;
}
