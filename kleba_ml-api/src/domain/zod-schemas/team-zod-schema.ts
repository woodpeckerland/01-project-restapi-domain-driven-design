import { z } from "zod";

// Validation schema for creating a new Team entity.
// Teams are used to group users within the system (e.g., departments or project groups).
export const createTeamSchema = z.object({
  // Required human-readable team name.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),
});

// Validation schema for updating a Team entity.
// Partial schema allows modifying only the provided fields.
export const updateTeamSchema = createTeamSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;
