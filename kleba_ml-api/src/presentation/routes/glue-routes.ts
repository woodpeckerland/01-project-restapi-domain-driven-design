import { Router } from "express";
import { GlueController } from "../controllers/glue-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createGlueSchema,
  updateGlueSchema,
} from "../../domain/zod-schemas/glue-zod-schema";

const router = Router();
const controller = new GlueController();

// Creates a new Glue entry after validating the incoming payload.
router.post(
  "/",
  validate(createGlueSchema),
  asyncHandler(controller.createGlue.bind(controller))
);

// Updates an existing Glue record and emits an update event.
router.put(
  "/:id",
  validate(updateGlueSchema),
  asyncHandler(controller.updateGlue.bind(controller))
);

// Retrieves the event history associated with a specific Glue entity.
router.get(
  "/:id/history",
  asyncHandler(controller.getGlueHistory.bind(controller))
);

// Fetches a single Glue entry by its ID.
router.get("/:id", asyncHandler(controller.getGlueById.bind(controller)));

// Deletes the Glue record identified by the provided ID.
router.delete("/:id", asyncHandler(controller.deleteGlue.bind(controller)));

// Lists all stored Glue entities.
router.get("/", asyncHandler(controller.listGlues.bind(controller)));

export default router;
