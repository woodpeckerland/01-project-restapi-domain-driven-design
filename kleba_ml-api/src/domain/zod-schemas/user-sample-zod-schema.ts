import { z } from "zod";

// Validation schema for creating a UserSample link.
// Represents the association between a user and a sample, e.g. for ownership or editing rights.
export const createUserSampleSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the sample.
  sampleId: z.number().int().positive(),
});

// Validation schema for updating a UserSample link.
// Partial schema allows selective updates.
export const updateUserSampleSchema = createUserSampleSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateUserSampleInput = z.infer<typeof createUserSampleSchema>;
export type UpdateUserSampleInput = z.infer<typeof updateUserSampleSchema>;
