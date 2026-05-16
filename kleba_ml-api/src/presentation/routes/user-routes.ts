import { Router } from "express";
import { UserController } from "../controllers/user-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserSchema,
  updateUserSchema,
} from "../../domain/zod-schemas/user-zod-schema";

const router = Router();
const controller = new UserController();

// Creates a new user after validating the request body against the schema.
router.post(
  "/",
  validate(createUserSchema),
  asyncHandler(controller.createUser.bind(controller))
);

// Updates an existing user using validated input data.
router.put(
  "/:id",
  validate(updateUserSchema),
  asyncHandler(controller.updateUser.bind(controller))
);

// Returns the complete event-sourced history for the given user.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserHistory.bind(controller))
);

// Retrieves a single user by its numeric identifier.
router.get("/:id", asyncHandler(controller.getUserById.bind(controller)));

// Deletes a user and returns HTTP 204 when the deletion succeeds.
router.delete("/:id", asyncHandler(controller.deleteUser.bind(controller)));

// Lists all users currently stored in the system.
router.get("/", asyncHandler(controller.listUsers.bind(controller)));

export default router;
