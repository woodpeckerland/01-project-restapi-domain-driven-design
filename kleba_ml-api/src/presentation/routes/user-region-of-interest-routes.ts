import { Router } from "express";
import { UserRegionOfInterestController } from "../controllers/user-region-of-interest-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserRegionOfInterestSchema,
  updateUserRegionOfInterestSchema,
} from "../../domain/zod-schemas/user-region-of-interest-schema";

const router = Router();
const controller = new UserRegionOfInterestController();

// Creates a new link between a user and a region of interest.
// Incoming data is validated against the corresponding Zod schema.
router.post(
  "/",
  validate(createUserRegionOfInterestSchema),
  asyncHandler(controller.createUserRegionOfInterest.bind(controller))
);

// Updates an existing user–ROI association after validating the payload.
router.put(
  "/:id",
  validate(updateUserRegionOfInterestSchema),
  asyncHandler(controller.updateUserRegionOfInterest.bind(controller))
);

// Returns the event-sourced history for this join-entity instance.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserRegionOfInterestHistory.bind(controller))
);

// Fetches a user–ROI association by its primary identifier.
router.get(
  "/:id",
  asyncHandler(controller.getUserRegionOfInterestById.bind(controller))
);

// Deletes a specific user–ROI record.
// Responds with HTTP 204 on successful deletion.
router.delete(
  "/:id",
  asyncHandler(controller.deleteUserRegionOfInterest.bind(controller))
);

// Retrieves a list of all user–ROI associations in the system.
router.get(
  "/",
  asyncHandler(controller.listUserRegionsOfInterest.bind(controller))
);

export default router;
