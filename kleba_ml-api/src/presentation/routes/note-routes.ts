import { Router } from "express";
import { NoteController } from "../controllers/note-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createNoteSchema,
  updateNoteSchema,
} from "../../domain/zod-schemas/note-zod-schema";

const router = Router();
const controller = new NoteController();

// Creates a new note resource. Validation ensures that exactly one FK target is provided.
router.post(
  "/",
  validate(createNoteSchema),
  asyncHandler(controller.createNote.bind(controller))
);

// Updates an existing note; supports partial updates via the update schema.
router.put(
  "/:id",
  validate(updateNoteSchema),
  asyncHandler(controller.updateNote.bind(controller))
);

// Returns all domain events associated with this note (audit and mutation history).
router.get(
  "/:id/history",
  asyncHandler(controller.getNoteHistory.bind(controller))
);

// Fetches one note entry by ID.
router.get("/:id", asyncHandler(controller.getNoteById.bind(controller)));

// Removes the note permanently. Responds with HTTP 204 on success.
router.delete("/:id", asyncHandler(controller.deleteNote.bind(controller)));

// Returns all notes stored in the system.
router.get("/", asyncHandler(controller.listNotes.bind(controller)));

export default router;
