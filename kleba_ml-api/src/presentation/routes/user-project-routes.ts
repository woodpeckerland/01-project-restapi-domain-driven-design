import { Router } from "express";
import { UserProjectController } from "../controllers/user-project-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserProjectSchema,
  updateUserProjectSchema,
} from "../../domain/zod-schemas/user-project-zod-schema";

const router = Router();
const controller = new UserProjectController();

// Creates a new association between a user and a project.
// Validates the incoming payload before forwarding it to the use-case.
router.post(
  "/",
  validate(createUserProjectSchema),
  asyncHandler(controller.createUserProject.bind(controller))
);

// Updates an existing user–project mapping using the validated request body.
router.put(
  "/:id",
  validate(updateUserProjectSchema),
  asyncHandler(controller.updateUserProject.bind(controller))
);

// Retrieves the full event-sourced history for this join-entity record.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserProjectHistory.bind(controller))
);

// Fetches a user–project association by its unique identifier.
router.get(
  "/:id",
  asyncHandler(controller.getUserProjectById.bind(controller))
);

// Removes a user–project link from the system.
// Returns HTTP 204 when deletion succeeds.
router.delete(
  "/:id",
  asyncHandler(controller.deleteUserProject.bind(controller))
);

// Returns all user–project associations stored in the database.
router.get("/", asyncHandler(controller.listUserProjects.bind(controller)));

export default router;
