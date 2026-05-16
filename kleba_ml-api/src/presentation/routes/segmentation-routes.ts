import { Router } from "express";
import { SegmentationController } from "../controllers/segmentation-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createSegmentationSchema,
  updateSegmentationSchema,
} from "../../domain/zod-schemas/segmentation-zod-schema";

const router = Router();
const controller = new SegmentationController();

// Creates a segmentation entry and writes an audit event through the EventStore.
router.post(
  "/",
  validate(createSegmentationSchema),
  asyncHandler(controller.createSegmentation.bind(controller))
);

// Applies partial updates to an existing segmentation entity.
router.put(
  "/:id",
  validate(updateSegmentationSchema),
  asyncHandler(controller.updateSegmentation.bind(controller))
);

// Returns all domain events that were triggered for the given segmentation.
router.get(
  "/:id/history",
  asyncHandler(controller.getSegmentationHistory.bind(controller))
);

// Retrieves a specific segmentation record by its numeric identifier.
router.get(
  "/:id",
  asyncHandler(controller.getSegmentationById.bind(controller))
);

// Removes a segmentation record. Successfully returns HTTP 204 on completion.
router.delete(
  "/:id",
  asyncHandler(controller.deleteSegmentation.bind(controller))
);

// Lists all segmentation entries available in the database.
router.get("/", asyncHandler(controller.listSegmentations.bind(controller)));

export default router;
