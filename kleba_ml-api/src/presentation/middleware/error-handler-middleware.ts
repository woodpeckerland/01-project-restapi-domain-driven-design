import { Request, Response, NextFunction } from "express";
import { Logger } from "../../shared/utils/logger";
import { HttpError } from "../../application/errors/http-errors";
import {
  DomainNotFoundError,
  DomainValidationError,
} from "../../domain/errors/domain-errors";
import {
  DatabaseError,
  EventStoreError,
} from "../../infrastructure/errors/infrastructure-errors";

const logger = new Logger("ErrorHandlerMiddleware");

interface AppError extends Error {
  status?: number;
}

// Centralized error handling middleware that normalizes all thrown errors
// into consistent HTTP responses and logs them accordingly.
export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  // Establishes default error metadata.
  let status = 500;
  let type = err.name || "InternalServerError";
  let message = err.message || "Internal Server Error";

  // Maps known domain-, application-, and infrastructure-level errors
  // to appropriate HTTP status codes.
  if (err instanceof HttpError) status = err.status;
  else if (err instanceof DomainNotFoundError) status = 404;
  else if (err instanceof DomainValidationError) status = 400;
  else if (err instanceof DatabaseError || err instanceof EventStoreError)
    status = 500;

  // Logs server-side issues as errors and client-side problems as warnings.
  if (status >= 500) logger.error(message, err);
  else logger.warn(message, err);

  // Sends a structured error response, including optional details
  // and stack traces in development mode.
  res.status(status).json({
    error: {
      type,
      message,
      ...((err as any).details && { details: (err as any).details }),
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    },
  });
}
