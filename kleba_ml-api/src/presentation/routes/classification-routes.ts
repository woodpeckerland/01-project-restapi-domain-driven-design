import { Router } from "express";
import { ClassificationController } from "../controllers/classification-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createClassificationSchema,
  updateClassificationSchema,
} from "../../domain/zod-schemas/classification-zod-schema";

const router = Router();
const controller = new ClassificationController();

// Creates a new Classification and triggers the corresponding domain event.
router.post(
  "/",
  validate(createClassificationSchema),
  asyncHandler(controller.createClassification.bind(controller))
);

// Updates an existing Classification and persists an update event.
router.put(
  "/:id",
  validate(updateClassificationSchema),
  asyncHandler(controller.updateClassification.bind(controller))
);

// Returns all domain events prefixed with "Classification", enabling audit trails.
router.get(
  "/:id/history",
  asyncHandler(controller.getClassificationHistory.bind(controller))
);

// Retrieves a specific Classification identified by its ID.
router.get(
  "/:id",
  asyncHandler(controller.getClassificationById.bind(controller))
);

// Deletes a Classification and records the deletion operation.
router.delete(
  "/:id",
  asyncHandler(controller.deleteClassification.bind(controller))
);

// Lists all existing Classification records.
router.get("/", asyncHandler(controller.listClassifications.bind(controller)));

export default router;
