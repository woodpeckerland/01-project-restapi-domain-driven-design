import { Router } from "express";
import { SampleAnalysisController } from "../controllers/sample-analysis-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createSampleAnalysisSchema,
  updateSampleAnalysisSchema,
} from "../../domain/zod-schemas/sample-analysis-zod-schema";

const router = Router();
const controller = new SampleAnalysisController();

// Creates a link between a sample and an analysis. Payload is validated beforehand.
router.post(
  "/",
  validate(createSampleAnalysisSchema),
  asyncHandler(controller.createSampleAnalysis.bind(controller))
);

// Updates an existing sample–analysis relationship with validated partial input.
router.put(
  "/:id",
  validate(updateSampleAnalysisSchema),
  asyncHandler(controller.updateSampleAnalysis.bind(controller))
);

// Retrieves the event history for the specified sample–analysis relation.
router.get(
  "/:id/history",
  asyncHandler(controller.getSampleAnalysisHistory.bind(controller))
);

// Fetches a single sample–analysis relation by its ID.
router.get(
  "/:id",
  asyncHandler(controller.getSampleAnalysisById.bind(controller))
);

// Deletes a sample–analysis relation. Returns HTTP 204 on success.
router.delete(
  "/:id",
  asyncHandler(controller.deleteSampleAnalysis.bind(controller))
);

// Returns all sample–analysis relations stored in the system.
router.get("/", asyncHandler(controller.listSampleAnalyses.bind(controller)));

export default router;
