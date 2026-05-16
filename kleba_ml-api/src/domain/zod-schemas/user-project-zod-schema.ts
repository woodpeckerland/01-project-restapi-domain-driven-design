import { z } from "zod";

// Validation schema for creating a UserProject link.
// Represents the association between a user and a project (e.g., membership, ownership).
export const createUserProjectSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the project.
  projectId: z.number().int().positive(),
});

// Validation schema for updating a UserProject entry.
// Partial schema allows modifying only the provided fields.
export const updateUserProjectSchema = createUserProjectSchema.partial();

// Strongly typed DTOs used across controllers and use cases.
export type CreateUserProjectInput = z.infer<typeof createUserProjectSchema>;
export type UpdateUserProjectInput = z.infer<typeof updateUserProjectSchema>;
