import { z } from "zod";

// Validation schema for creating a new Sample entity.
// Represents a physical test specimen including material composition and metadata.
export const createSampleSchema = z.object({
  // Required human-readable sample name.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),

  // Optional manufacturer information for traceability.
  manufacturer: z
    .string()
    .max(100, "Manufacturer cannot exceed 100 characters")
    .optional(),

  // Optional descriptive metadata about the sample.
  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),

  // Indicates whether the sample is bent or deformed as part of preparation or testing.
  isBent: z.boolean().default(false),

  // Required foreign keys linking the sample to its material composition.
  materialId: z.number().int().positive(),
  glueId: z.number().int().positive(),

  // Optional material components depending on the specific sample construction.
  laminationId: z.number().int().positive().optional(),
  coatingId: z.number().int().positive().optional(),
});

// Validation schema for updating a Sample entity.
// Partial schema allows modifying only selected fields.
export const updateSampleSchema = createSampleSchema.partial();

// Strongly typed DTOs used across controllers and use cases.
export type CreateSampleInput = z.infer<typeof createSampleSchema>;
export type UpdateSampleInput = z.infer<typeof updateSampleSchema>;
