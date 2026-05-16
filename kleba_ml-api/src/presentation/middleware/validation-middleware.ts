import { ZodType } from "zod";
import { Request, Response, NextFunction } from "express";
import { DomainValidationError } from "../../domain/errors/domain-errors";

// Middleware factory that validates incoming request bodies using a provided Zod schema.
// Any validation issue is converted into a DomainValidationError with structured details.
export const validate =
  (schema: ZodType) => (req: Request, _res: Response, next: NextFunction) => {
    try {
      // Parses and validates the request payload against the given Zod schema.
      // Throws a ZodError when validation fails.
      schema.parse(req.body);
      next();
    } catch (e: any) {
      // Extracts detailed validation issues when ZodError is thrown.
      if (e.errors) {
        const details = e.errors.map((err: any) => ({
          path: err.path.join("."),
          message: err.message,
        }));

        // Wraps Zod validation issues in a unified domain-level validation error.
        const error = new DomainValidationError("Validation failed");
        (error as any).details = details;
        throw error;
      }

      // Handles unexpected errors during schema parsing.
      const error = new DomainValidationError("Validation failed");
      (error as any).details = [{ message: e.message }];
      throw error;
    }
  };
