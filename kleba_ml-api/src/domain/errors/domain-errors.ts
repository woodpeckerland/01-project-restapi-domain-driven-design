// Base class for all domain-specific errors thrown within the domain layer.
// Extends the native Error object and fixes the prototype chain to ensure
// correct instanceof behavior in TypeScript environments.
export class DomainError extends Error {
  constructor(message: string) {
    super(message);

    // Ensure the correct error class name is set for logging and debugging.
    this.name = this.constructor.name;

    // Required to properly extend built-in Error in TypeScript.
    Object.setPrototypeOf(this, DomainError.prototype);
  }
}

// Error indicating that a domain entity could not be found.
// Typically thrown by repositories when lookup operations fail.
export class DomainNotFoundError extends DomainError {
  constructor(message: string = "Resource not found") {
    super(message);
  }
}

// Error representing invalid domain state or violated domain invariants.
// Useful for enforcing business rules and validating domain entities or value objects.
export class DomainValidationError extends DomainError {
  constructor(message: string = "Domain validation failed") {
    super(message);
  }
}
