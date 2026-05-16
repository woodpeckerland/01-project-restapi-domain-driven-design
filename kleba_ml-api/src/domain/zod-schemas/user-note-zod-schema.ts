import { z } from "zod";

// Validation schema for creating a UserNote link.
// Represents the association between a user and a specific note.
export const createUserNoteSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the note.
  noteId: z.number().int().positive(),
});

// Validation schema for updating a UserNote entry.
// Partial schema allows modifying only the provided fields.
export const updateUserNoteSchema = createUserNoteSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateUserNoteInput = z.infer<typeof createUserNoteSchema>;
export type UpdateUserNoteInput = z.infer<typeof updateUserNoteSchema>;
