import { Router } from "express";
import { RoleController } from "../controllers/role-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createRoleSchema,
  updateRoleSchema,
} from "../../domain/zod-schemas/role-zod-schema";

const router = Router();
const controller = new RoleController();

// Creates a new role entity after validating the incoming payload.
router.post(
  "/",
  validate(createRoleSchema),
  asyncHandler(controller.createRole.bind(controller))
);

// Updates an existing role using validated partial input.
router.put(
  "/:id",
  validate(updateRoleSchema),
  asyncHandler(controller.updateRole.bind(controller))
);

// Retrieves the full event history (audit log) for the specified role.
router.get(
  "/:id/history",
  asyncHandler(controller.getRoleHistory.bind(controller))
);

// Fetches a single role by its numeric ID.
router.get("/:id", asyncHandler(controller.getRoleById.bind(controller)));

// Deletes a role. Responds with HTTP 204 if the operation succeeds.
router.delete("/:id", asyncHandler(controller.deleteRole.bind(controller)));

// Lists all roles stored in the system.
router.get("/", asyncHandler(controller.listRoles.bind(controller)));

export default router;
