import { Router } from "express";
import { MaterialController } from "../controllers/material-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createMaterialSchema,
  updateMaterialSchema,
} from "../../domain/zod-schemas/material-zod-schema";

const router = Router();
const controller = new MaterialController();

// Creates a new material entity after validating required fields.
router.post(
  "/",
  validate(createMaterialSchema),
  asyncHandler(controller.createMaterial.bind(controller))
);

// Updates an existing material entry by ID using partial validation rules.
router.put(
  "/:id",
  validate(updateMaterialSchema),
  asyncHandler(controller.updateMaterial.bind(controller))
);

// Retrieves the full event history for a specific material.
router.get(
  "/:id/history",
  asyncHandler(controller.getMaterialHistory.bind(controller))
);

// Fetches a single material entity by its ID.
router.get("/:id", asyncHandler(controller.getMaterialById.bind(controller)));

// Deletes a material record; responds with 204 on success.
router.delete("/:id", asyncHandler(controller.deleteMaterial.bind(controller)));

// Lists all available materials in the system.
router.get("/", asyncHandler(controller.listMaterials.bind(controller)));

export default router;
