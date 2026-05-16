import { Router } from "express";
import { FractureController } from "../controllers/fracture-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createFractureSchema,
  updateFractureSchema,
} from "../../domain/zod-schemas/fracture-zod-schema";

const router = Router();
const controller = new FractureController();

// Creates a new Fracture entity after validating the request body.
router.post(
  "/",
  validate(createFractureSchema),
  asyncHandler(controller.createFracture.bind(controller))
);

// Updates an existing Fracture entry and triggers an update event.
router.put(
  "/:id",
  validate(updateFractureSchema),
  asyncHandler(controller.updateFracture.bind(controller))
);

// Returns the event history for the Fracture identified by the provided ID.
router.get(
  "/:id/history",
  asyncHandler(controller.getFractureHistory.bind(controller))
);

// Retrieves a single Fracture record by its ID.
router.get("/:id", asyncHandler(controller.getFractureById.bind(controller)));

// Deletes the Fracture entry associated with the given ID.
router.delete("/:id", asyncHandler(controller.deleteFracture.bind(controller)));

// Returns a list of all stored Fracture entities.
router.get("/", asyncHandler(controller.listFractures.bind(controller)));

export default router;
