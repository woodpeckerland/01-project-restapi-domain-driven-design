import { z } from "zod";

// Validation schema for creating a new Fracture entity.
// Represents metadata describing the fracture type and optional contextual information.
export const createFractureSchema = z.object({
  // Required name of the fracture type (e.g., "Cohesive", "Adhesive").
  type: z
    .string()
    .min(1, "Type is required")
    .max(100, "Type cannot exceed 100 characters"),

  // Optional text describing the fracture in more detail.
  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});

// Partial schema for updating a Fracture entity.
// Allows selective updates without requiring all fields.
export const updateFractureSchema = createFractureSchema.partial();

// Strongly typed input definitions used in controllers and use cases.
export type CreateFractureInput = z.infer<typeof createFractureSchema>;
export type UpdateFractureInput = z.infer<typeof updateFractureSchema>;
