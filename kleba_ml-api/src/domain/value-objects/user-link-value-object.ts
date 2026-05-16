import { DomainValueObject } from "./parent-value-object";

// Represents a generic link between a user and another domain object.
// Serves as a base structure for more specific user-to-resource associations.
export interface UserLink extends DomainValueObject {
  // Identifier of the user this link belongs to.
  userId: number;
}
