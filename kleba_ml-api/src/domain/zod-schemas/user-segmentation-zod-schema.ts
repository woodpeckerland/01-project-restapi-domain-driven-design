import { z } from "zod";

// Validation schema for creating a UserSegmentation link.
// Represents the association between a user and a segmentation result,
// typically used for tracking authorship or editing permissions.
export const createUserSegmentationSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the segmentation entity.
  segmentationId: z.number().int().positive(),
});

// Validation schema for updating a UserSegmentation entry.
// Partial schema allows modifying only the provided fields.
export const updateUserSegmentationSchema =
  createUserSegmentationSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateUserSegmentationInput = z.infer<
  typeof createUserSegmentationSchema
>;
export type UpdateUserSegmentationInput = z.infer<
  typeof updateUserSegmentationSchema
>;
