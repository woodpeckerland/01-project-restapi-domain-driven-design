import { Router } from "express";
import { UserRoleController } from "../controllers/user-role-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserRoleSchema,
  updateUserRoleSchema,
} from "../../domain/zod-schemas/user-role-zod-schema";

const router = Router();
const controller = new UserRoleController();

// Creates a new user–role association after validating the incoming payload.
router.post(
  "/",
  validate(createUserRoleSchema),
  asyncHandler(controller.createUserRole.bind(controller))
);

// Updates an existing user–role mapping using validated request data.
router.put(
  "/:id",
  validate(updateUserRoleSchema),
  asyncHandler(controller.updateUserRole.bind(controller))
);

// Returns the event-sourced history for a specific user–role record.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserRoleHistory.bind(controller))
);

// Retrieves a single user–role association by its identifier.
router.get("/:id", asyncHandler(controller.getUserRoleById.bind(controller)));

// Removes a user–role association and responds with HTTP 204 on success.
router.delete("/:id", asyncHandler(controller.deleteUserRole.bind(controller)));

// Lists all user–role associations stored in the system.
router.get("/", asyncHandler(controller.listUserRoles.bind(controller)));

export default router;
