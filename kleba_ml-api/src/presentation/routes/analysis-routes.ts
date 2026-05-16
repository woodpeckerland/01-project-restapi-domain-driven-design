import { Router } from "express";
import { AnalysisController } from "../controllers/analysis-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createAnalysisSchema,
  updateAnalysisSchema,
} from "../../domain/zod-schemas/analysis-zod-schema";

const router = Router();
const controller = new AnalysisController();

// Registers a new Analysis by delegating input validation,
// event logging, and persistence to the responsible use case.
router.post(
  "/",
  validate(createAnalysisSchema),
  asyncHandler(controller.createAnalysis.bind(controller))
);

// Updates an existing Analysis and records an event
// representing the performed modification.
router.put(
  "/:id",
  validate(updateAnalysisSchema),
  asyncHandler(controller.updateAnalysis.bind(controller))
);

// Returns all domain events associated with this Analysis,
// enabling audit logging and traceability.
router.get(
  "/:id/history",
  asyncHandler(controller.getAnalysisHistory.bind(controller))
);

// Retrieves a single Analysis instance by its ID.
router.get("/:id", asyncHandler(controller.getAnalysisById.bind(controller)));

// Deletes an Analysis and triggers a corresponding domain event.
router.delete("/:id", asyncHandler(controller.deleteAnalysis.bind(controller)));

// Lists all Analysis records without filters or pagination.
router.get("/", asyncHandler(controller.listAnalyses.bind(controller)));

export default router;
