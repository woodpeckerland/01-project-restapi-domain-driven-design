import { DomainEntity } from "./parent-entity";

// Represents a reusable base structure for material-related components such as
// Material, Glue, Coating, and Lamination.
// Encapsulates common attributes shared across these domain entities.
export interface MaterialComponent extends DomainEntity {
  // Functional type of the material component (e.g., “Glue”, “Coating”).
  type: string;

  // Optional manufacturer information for traceability and documentation.
  manufacturer?: string;

  // Optional descriptive metadata about the component.
  description?: string;
}
