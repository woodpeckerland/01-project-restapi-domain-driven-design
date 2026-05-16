import { Router } from "express";
import { LaminationController } from "../controllers/lamination-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createLaminationSchema,
  updateLaminationSchema,
} from "../../domain/zod-schemas/lamination-zod-schema";

const router = Router();
const controller = new LaminationController();

// Creates a new lamination record after validating the request payload.
router.post(
  "/",
  validate(createLaminationSchema),
  asyncHandler(controller.createLamination.bind(controller))
);

// Updates an existing lamination entry by ID, applying partial validation rules.
router.put(
  "/:id",
  validate(updateLaminationSchema),
  asyncHandler(controller.updateLamination.bind(controller))
);

// Returns the full event history for a lamination entity.
router.get(
  "/:id/history",
  asyncHandler(controller.getLaminationHistory.bind(controller))
);

// Retrieves a single lamination entity by ID.
router.get("/:id", asyncHandler(controller.getLaminationById.bind(controller)));

// Removes a lamination entry; returns 204 on success without a response body.
router.delete(
  "/:id",
  asyncHandler(controller.deleteLamination.bind(controller))
);

// Lists all laminations stored in the system.
router.get("/", asyncHandler(controller.listLaminations.bind(controller)));

export default router;
