import { Router } from "express";
import { RegionOfInterestController } from "../controllers/region-of-interest-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createRegionOfInterestSchema,
  updateRegionOfInterestSchema,
} from "../../domain/zod-schemas/region-of-interest-zod-schema";

const router = Router();
const controller = new RegionOfInterestController();

// Creates a new region of interest after validating the incoming payload.
router.post(
  "/",
  validate(createRegionOfInterestSchema),
  asyncHandler(controller.createRegionOfInterest.bind(controller))
);

// Updates an existing region of interest using validated partial input.
router.put(
  "/:id",
  validate(updateRegionOfInterestSchema),
  asyncHandler(controller.updateRegionOfInterest.bind(controller))
);

// Returns the event history (audit log) for a specific region of interest.
router.get(
  "/:id/history",
  asyncHandler(controller.getRegionOfInterestHistory.bind(controller))
);

// Retrieves a single region of interest by its ID.
router.get(
  "/:id",
  asyncHandler(controller.getRegionOfInterestById.bind(controller))
);

// Deletes a region of interest. Responds with 204 on success.
router.delete(
  "/:id",
  asyncHandler(controller.deleteRegionOfInterest.bind(controller))
);

// Lists all regions of interest stored in the system.
router.get(
  "/",
  asyncHandler(controller.listRegionsOfInterest.bind(controller))
);

export default router;
