// Base class for infrastructure-level errors.
// These represent failures in external systems such as the database, file system, or event store.
export class InfrastructureError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;

    // Ensures correct prototype chain for custom error classes in TypeScript.
    // Without this, `instanceof InfrastructureError` may fail at runtime.
    Object.setPrototypeOf(this, InfrastructureError.prototype);
  }
}

// Error thrown when a database operation fails.
// Used to wrap low-level DB errors and expose a consistent error type to higher layers.
export class DatabaseError extends InfrastructureError {
  constructor(message: string = "Database error occurred") {
    super(message);
  }
}

// Error thrown when interacting with the event store fails.
// Allows controllers and middleware to distinguish event-sourcing failures
// from other infrastructure issues.
export class EventStoreError extends InfrastructureError {
  constructor(message: string = "Event store error occurred") {
    super(message);
  }
}
