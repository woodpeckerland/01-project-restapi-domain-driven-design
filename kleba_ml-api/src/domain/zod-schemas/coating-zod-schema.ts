import { z } from "zod";

// Validation schema for creating a new Coating entity.
// Mirrors the shared structure of MaterialComponent-based domain objects.
export const createCoatingSchema = z.object({
  // Functional type of the coating (e.g., "Primer", "Top Layer").
  // Required and length-constrained for data integrity.
  type: z
    .string()
    .min(1, "Type is required")
    .max(100, "Type cannot exceed 100 characters"),

  // Optional manufacturer information.
  manufacturer: z
    .string()
    .max(100, "Manufacturer cannot exceed 100 characters")
    .optional(),

  // Optional human-readable description or metadata about the coating.
  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});

// Validation schema for updating a Coating entity.
// Partial schema allows any subset of fields to be modified.
export const updateCoatingSchema = createCoatingSchema.partial();

// Strongly typed DTO structures used in controllers and use cases.
export type CreateCoatingInput = z.infer<typeof createCoatingSchema>;
export type UpdateCoatingInput = z.infer<typeof updateCoatingSchema>;
