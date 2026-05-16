import { Router } from "express";
import { UserSegmentationController } from "../controllers/user-segmentation-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserSegmentationSchema,
  updateUserSegmentationSchema,
} from "../../domain/zod-schemas/user-segmentation-zod-schema";

const router = Router();
const controller = new UserSegmentationController();

// Creates a new user–segmentation relation after validating the payload.
router.post(
  "/",
  validate(createUserSegmentationSchema),
  asyncHandler(controller.createUserSegmentation.bind(controller))
);

// Updates an existing user–segmentation association by its ID.
router.put(
  "/:id",
  validate(updateUserSegmentationSchema),
  asyncHandler(controller.updateUserSegmentation.bind(controller))
);

// Returns the full event-sourced history for a user–segmentation relation.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserSegmentationHistory.bind(controller))
);

// Retrieves a specific user–segmentation mapping using its ID.
router.get(
  "/:id",
  asyncHandler(controller.getUserSegmentationById.bind(controller))
);

// Deletes a user–segmentation relation and returns HTTP 204 on success.
router.delete(
  "/:id",
  asyncHandler(controller.deleteUserSegmentation.bind(controller))
);

// Lists all user–segmentation relations stored in the system.
router.get(
  "/",
  asyncHandler(controller.listUserSegmentations.bind(controller))
);

export default router;
