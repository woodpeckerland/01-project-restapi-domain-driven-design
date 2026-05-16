import { Router } from "express";
import { UserNoteController } from "../controllers/user-note-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserNoteSchema,
  updateUserNoteSchema,
} from "../../domain/zod-schemas/user-note-zod-schema";

const router = Router();
const controller = new UserNoteController();

// Creates a new user–note association after validating the input payload.
// This join-entity links a user to a specific note with additional metadata if required.
router.post(
  "/",
  validate(createUserNoteSchema),
  asyncHandler(controller.createUserNote.bind(controller))
);

// Updates an existing user–note link using validated request data.
router.put(
  "/:id",
  validate(updateUserNoteSchema),
  asyncHandler(controller.updateUserNote.bind(controller))
);

// Retrieves the complete domain-event history for this record.
// Useful for debugging, auditing, and temporal reconstruction of state changes.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserNoteHistory.bind(controller))
);

// Fetches a user–note link by its unique identifier.
router.get("/:id", asyncHandler(controller.getUserNoteById.bind(controller)));

// Deletes an existing user–note mapping.
// Responds with HTTP 204 on success.
router.delete("/:id", asyncHandler(controller.deleteUserNote.bind(controller)));

// Returns a list of all user–note mappings in the system.
router.get("/", asyncHandler(controller.listUserNotes.bind(controller)));

export default router;
