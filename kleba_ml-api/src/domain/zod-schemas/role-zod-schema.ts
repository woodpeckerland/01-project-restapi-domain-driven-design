import { z } from "zod";

// Validation schema for creating a new Role entity.
// Represents system-level permissions or access designations (e.g., "Admin", "Researcher").
export const createRoleSchema = z.object({
  // Required textual identifier of the role.
  type: z
    .string()
    .min(1, "Type is required")
    .max(100, "Type cannot exceed 100 characters"),
});

// Validation schema for updating a Role entity.
// Partial schema allows modifying only the provided fields.
export const updateRoleSchema = createRoleSchema.partial();

// Strongly typed DTO structures used across controllers and use cases.
export type CreateRoleInput = z.infer<typeof createRoleSchema>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
