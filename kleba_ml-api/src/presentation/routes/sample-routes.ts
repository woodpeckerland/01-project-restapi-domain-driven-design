import { Router } from "express";
import { SampleController } from "../controllers/sample-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createSampleSchema,
  updateSampleSchema,
} from "../../domain/zod-schemas/sample-zod-schema";

const router = Router();
const controller = new SampleController();

// Creates a new sample record after validating the incoming payload.
router.post(
  "/",
  validate(createSampleSchema),
  asyncHandler(controller.createSample.bind(controller))
);

// Updates an existing sample. Only fields present in the request body are modified.
router.put(
  "/:id",
  validate(updateSampleSchema),
  asyncHandler(controller.updateSample.bind(controller))
);

// Returns all domain events associated with a specific sample.
router.get(
  "/:id/history",
  asyncHandler(controller.getSampleHistory.bind(controller))
);

// Retrieves a single sample by its numeric identifier.
router.get("/:id", asyncHandler(controller.getSampleById.bind(controller)));

// Deletes a sample. Successful deletions send an HTTP 204 response.
router.delete("/:id", asyncHandler(controller.deleteSample.bind(controller)));

// Lists all samples stored in the database.
router.get("/", asyncHandler(controller.listSamples.bind(controller)));

export default router;
