import { z } from "zod";

// Validation schema for creating a new Image entity.
// Ensures valid file metadata and enforces classification-related constraints.
export const createImageSchema = z.object({
  // Human-readable name for the image; required and length-limited.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),

  // URL pointing to the stored image file.
  imgUrl: z.url("Invalid url"),

  // Pair number indicating whether the image is part '1' or '2' of a sample pair.
  // Domain rule: must be exactly 1 or 2.
  pairNumber: z
    .number()
    .int()
    .min(1, "Pair number must be 1 or 2")
    .max(2, "Pair number must be 1 or 2"),

  // Indicates which physical sample half ('A' or 'B') this image represents.
  partDesignation: z.enum(["A", "B"], "Part designation must be 'A' or 'B'"),

  // Foreign key linking the image to a Sample entity.
  sampleId: z.number().int().positive(),
});

// Validation schema for updating an Image entity.
// Uses a partial version to allow selective modifications.
export const updateImageSchema = createImageSchema.partial();

// Strongly typed DTO structures used within controllers and use cases.
export type CreateImageInput = z.infer<typeof createImageSchema>;
export type UpdateImageInput = z.infer<typeof updateImageSchema>;
