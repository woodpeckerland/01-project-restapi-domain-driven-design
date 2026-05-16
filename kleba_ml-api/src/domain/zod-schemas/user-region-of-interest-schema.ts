import { z } from "zod";

// Validation schema for creating a UserRegionOfInterest link.
// Represents the association between a user and a Region of Interest (ROI),
// typically used to track ownership or editing permissions.
export const createUserRegionOfInterestSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the Region of Interest.
  regionOfInterestId: z.number().int().positive(),
});

// Validation schema for updating a UserRegionOfInterest entry.
// Partial schema allows updating only a subset of fields.
export const updateUserRegionOfInterestSchema =
  createUserRegionOfInterestSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateUserRegionOfInterestInput = z.infer<
  typeof createUserRegionOfInterestSchema
>;
export type UpdateUserRegionOfInterestInput = z.infer<
  typeof updateUserRegionOfInterestSchema
>;
