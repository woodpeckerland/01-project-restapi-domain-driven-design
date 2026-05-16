import { z } from "zod";

// Validation schema for creating a new Lamination entity.
// Follows the shared structure of MaterialComponent-derived domain objects.
export const createLaminationSchema = z.object({
  // Functional type of the lamination (e.g., "Film", "Foil", "Composite").
  type: z
    .string()
    .min(1, "Type is required")
    .max(100, "Type cannot exceed 100 characters"),

  // Optional manufacturer information for traceability and documentation.
  manufacturer: z
    .string()
    .max(100, "Manufacturer cannot exceed 100 characters")
    .optional(),

  // Optional descriptive metadata, e.g., material composition or application notes.
  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});

// Validation schema for updating a Lamination entity.
// Partial schema allows updating only the specified fields.
export const updateLaminationSchema = createLaminationSchema.partial();

// Strongly typed DTO structures for use in controllers and use cases.
export type CreateLaminationInput = z.infer<typeof createLaminationSchema>;
export type UpdateLaminationInput = z.infer<typeof updateLaminationSchema>;
