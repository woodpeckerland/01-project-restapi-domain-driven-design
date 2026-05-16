import { Request, Response, NextFunction } from "express";
import { db } from "../../infrastructure/db/singleton-db";
import { Logger } from "../../shared/utils/logger";
import { DatabaseError } from "../../infrastructure/errors/infrastructure-errors";

const logger = new Logger("AttachDatabaseMiddleware");

export function attachDatabase(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    // Ensures the global database instance is available before attaching it to the request.
    if (!db) {
      throw new DatabaseError("Database connection is not available");
    }

    // Exposes the shared Drizzle database instance to the request pipeline.
    req.dbConnection = db;
    logger.debug("Database connection attached successfully");

    next();
  } catch (err: any) {
    // Logs the failure and forwards a standardized infrastructure error.
    logger.error("Failed to attach database", err);
    next(new DatabaseError("Failed to initialize database connection"));
  }
}
