import { Request, Response, NextFunction } from "express";

// Wraps async route handlers and forwards rejected Promises to Express error pipeline.
// This prevents unhandled Promise rejections and centralizes error handling.
// Generics provide full type safety for route parameters, body, query, and response types.
export const asyncHandler = <
  P = {}, // URL params type
  ResBody = any, // Response body type
  ReqBody = any, // Request body type
  ReqQuery = any // Query params type
>(
  fn: (
    req: Request<P, ResBody, ReqBody, ReqQuery>,
    res: Response<ResBody>,
    next: NextFunction
  ) => Promise<any>
) => {
  return (
    req: Request<P, ResBody, ReqBody, ReqQuery>,
    res: Response<ResBody>,
    next: NextFunction
  ) => {
    // Executes async handler and forwards any errors to the next middleware.
    fn(req, res, next).catch(next);
  };
};
