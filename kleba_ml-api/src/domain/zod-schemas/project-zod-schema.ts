import { z } from "zod";

// Validation schema for creating a new Project entity.
// Ensures that a valid, human-readable project name is provided.
export const createProjectSchema = z.object({
  // Required name of the project; length-limited for consistency and UI constraints.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),
});

// Validation schema for updating a Project entity.
// Partial schema allows modifying only the fields that are provided.
export const updateProjectSchema = createProjectSchema.partial();

// Strongly typed DTOs used across controllers and use cases.
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
