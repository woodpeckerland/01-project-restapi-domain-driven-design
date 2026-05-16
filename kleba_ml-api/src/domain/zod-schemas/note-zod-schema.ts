import { z } from "zod";

// Validation schema for creating a new Note entity.
// Supports optional association with exactly one domain object (project, analysis, or sample).
export const createNoteSchema = z
  .object({
    // Required title for the note.
    title: z
      .string()
      .min(1, "Title is required")
      .max(100, "Title cannot exceed 100 characters"),

    // Optional textual content, limited for storage and readability.
    content: z
      .string()
      .max(1000, "Content cannot exceed 1000 characters")
      .optional(),

    // Indicates whether the note is visible only to the creator.
    isPrivate: z.boolean().default(true),

    // Optional associations — a note must belong to exactly one of these.
    projectId: z.number().int().positive().optional(),
    analysisId: z.number().int().positive().optional(),
    sampleId: z.number().int().positive().optional(),
  })
  .refine(
    (data) => {
      // Enforce business rule: exactly one association must be provided.
      const count =
        Number(!!data.projectId) +
        Number(!!data.analysisId) +
        Number(!!data.sampleId);

      return count === 1;
    },
    {
      message:
        "Exactly one of projectId, analysisId or sampleId must be provided",
      path: ["projectId"], // Attach the error to a stable field.
    }
  );

// Partial schema for updating notes.
// Allows updating only a subset of fields.
export const updateNoteSchema = createNoteSchema.partial();

// Strongly typed DTOs for use in controllers and use cases.
export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
