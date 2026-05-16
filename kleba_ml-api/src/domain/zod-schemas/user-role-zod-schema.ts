import { z } from "zod";

// Validation schema for creating a UserRole link.
// Represents the assignment of a role to a user (e.g., Admin, Researcher).
export const createUserRoleSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the role.
  roleId: z.number().int().positive(),
});

// Validation schema for updating a UserRole entry.
// Partial schema allows modifying only the fields that are provided.
export const updateUserRoleSchema = createUserRoleSchema.partial();

// Strongly typed DTOs used across controllers and use cases.
export type CreateUserRoleInput = z.infer<typeof createUserRoleSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
