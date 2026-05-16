// Base class for all HTTP-related errors thrown within the application.
// Extends the native Error object to include an HTTP status code and a proper prototype chain.
export class HttpError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;

    // Ensure the error name reflects the concrete subclass.
    this.name = this.constructor.name;

    // Required because TypeScript does not set the prototype correctly when extending built-ins.
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}

// Error type for invalid client requests (e.g., malformed input, validation issues).
export class BadRequestError extends HttpError {
  constructor(message: string = "Bad request") {
    super(message, 400);
  }
}

// Error type for missing or invalid authentication credentials.
export class UnauthorizedError extends HttpError {
  constructor(message: string = "Unauthorized") {
    super(message, 401);
  }
}

// Error type for authenticated users lacking the required permissions.
export class ForbiddenError extends HttpError {
  constructor(message: string = "Forbidden") {
    super(message, 403);
  }
}

// Error type for resources that cannot be found in the system (e.g., lookup by ID failed).
export class NotFoundError extends HttpError {
  constructor(message: string = "Resource not found") {
    super(message, 404);
  }
}
