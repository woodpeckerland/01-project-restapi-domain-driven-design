import { Request, Response, NextFunction } from "express";
import { EventStore } from "../../infrastructure/eventstore/event-store";
import { Logger } from "../../shared/utils/logger";
import { EventStoreError } from "../../infrastructure/errors/infrastructure-errors";

const logger = new Logger("AttachEventStoreMiddleware");
const eventStore = new EventStore();

export function attachEventStore(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    // Ensures that the event store instance exists before exposing it to the request.
    if (!eventStore) {
      throw new EventStoreError("Event store is not available");
    }

    // Attaches the shared EventStore instance to the request object.
    req.eventStore = eventStore;
    logger.debug("Event store attached successfully");

    next();
  } catch (err: any) {
    // Logs the failure and forwards a standardized infrastructure error.
    logger.error("Failed to attach event store", err);
    next(new EventStoreError("Failed to initialize event store"));
  }
}
