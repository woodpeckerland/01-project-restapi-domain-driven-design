import { z } from "zod";

// Validation schema for creating a new Analysis entity.
// Ensures basic domain constraints such as required name and valid project reference.
export const createAnalysisSchema = z.object({
  // Human-readable name of the analysis; required and length-limited.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),

  // Foreign key reference to the parent project; must be a positive integer.
  projectId: z.number().int().positive(),
});

// Validation schema for updating an Analysis entity.
// Uses a partial version of the create schema to allow partial updates.
export const updateAnalysisSchema = createAnalysisSchema.partial();

// Strongly typed input definitions for use in controllers and use cases.
export type CreateAnalysisInput = z.infer<typeof createAnalysisSchema>;
export type UpdateAnalysisInput = z.infer<typeof updateAnalysisSchema>;
