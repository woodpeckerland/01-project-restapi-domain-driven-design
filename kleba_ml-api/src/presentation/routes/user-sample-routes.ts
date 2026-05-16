import { Router } from "express";
import { UserSampleController } from "../controllers/user-sample-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserSampleSchema,
  updateUserSampleSchema,
} from "../../domain/zod-schemas/user-sample-zod-schema";

const router = Router();
const controller = new UserSampleController();

// Creates a new user–sample association after validating the request body.
router.post(
  "/",
  validate(createUserSampleSchema),
  asyncHandler(controller.createUserSample.bind(controller))
);

// Updates an existing user–sample relation identified by its ID.
router.put(
  "/:id",
  validate(updateUserSampleSchema),
  asyncHandler(controller.updateUserSample.bind(controller))
);

// Returns the full event-sourced history for this user–sample relation.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserSampleHistory.bind(controller))
);

// Retrieves a single user–sample mapping by its ID.
router.get("/:id", asyncHandler(controller.getUserSampleById.bind(controller)));

// Deletes a user–sample mapping and responds with HTTP 204 on success.
router.delete(
  "/:id",
  asyncHandler(controller.deleteUserSample.bind(controller))
);

// Lists all user–sample mappings stored in the system.
router.get("/", asyncHandler(controller.listUserSamples.bind(controller)));

export default router;
