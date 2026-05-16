import { Router } from "express";
import { CoatingController } from "../controllers/coating-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createCoatingSchema,
  updateCoatingSchema,
} from "../../domain/zod-schemas/coating-zod-schema";

const router = Router();
const controller = new CoatingController();

// Creates a new Coating record and triggers the corresponding domain event.
router.post(
  "/",
  validate(createCoatingSchema),
  asyncHandler(controller.createCoating.bind(controller))
);

// Updates an existing Coating entity and records an update event in the event store.
router.put(
  "/:id",
  validate(updateCoatingSchema),
  asyncHandler(controller.updateCoating.bind(controller))
);

// Retrieves all domain events related to the Coating identified by the given ID.
router.get(
  "/:id/history",
  asyncHandler(controller.getCoatingHistory.bind(controller))
);

// Fetches a single Coating entity by its ID.
router.get("/:id", asyncHandler(controller.getCoatingById.bind(controller)));

// Deletes a Coating entry and logs the deletion operation.
router.delete("/:id", asyncHandler(controller.deleteCoating.bind(controller)));

// Returns a list of all Coating entities in the system.
router.get("/", asyncHandler(controller.listCoatings.bind(controller)));

export default router;
