import { Router } from "express";
import { ImageController } from "../controllers/image-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createImageSchema,
  updateImageSchema,
} from "../../domain/zod-schemas/image-zod-schema";

const router = Router();
const controller = new ImageController();

// Creates a new Image entity after validating the incoming request body.
router.post(
  "/",
  validate(createImageSchema),
  asyncHandler(controller.createImage.bind(controller))
);

// Updates an existing Image record and triggers an event-log entry.
router.put(
  "/:id",
  validate(updateImageSchema),
  asyncHandler(controller.updateImage.bind(controller))
);

// Retrieves the full event history for a specific Image entity.
router.get(
  "/:id/history",
  asyncHandler(controller.getImageHistory.bind(controller))
);

// Fetches a single Image entry by its ID.
router.get("/:id", asyncHandler(controller.getImageById.bind(controller)));

// Deletes the Image entity matching the provided ID.
router.delete("/:id", asyncHandler(controller.deleteImage.bind(controller)));

// Lists all Image entries stored in the system.
router.get("/", asyncHandler(controller.listImages.bind(controller)));

export default router;
