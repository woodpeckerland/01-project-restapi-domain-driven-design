import { z } from "zod";

// Validation schema for creating a new Classification entity.
// Ensures a valid confidence value and correct foreign key references.
export const createClassificationSchema = z.object({
  // Confidence score of the classification result; must be in [0, 100].
  percentageMatch: z
    .number()
    .min(0, "Percentage must be at least 0")
    .max(100, "Percentage cannot exceed 100"),

  // Reference to the related fracture entity; must be a positive int.
  fractureId: z.number().int().positive(),

  // Reference to the segmentation used in the classification; must be a positive int.
  segmentationId: z.number().int().positive(),
});

// Validation schema for updating a Classification entity.
// Uses a partial version to allow selective field updates.
export const updateClassificationSchema = createClassificationSchema.partial();

// Strongly typed input structures derived from the Zod schemas.
export type CreateClassificationInput = z.infer<
  typeof createClassificationSchema
>;
export type UpdateClassificationInput = z.infer<
  typeof updateClassificationSchema
>;
