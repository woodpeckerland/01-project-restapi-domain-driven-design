import { z } from "zod";

// Validation schema for creating a new Material entity.
// Shares the same structure as other MaterialComponent-derived domain objects.
export const createMaterialSchema = z.object({
  // Functional type of the material (e.g., “Aluminum”, “Steel”, “Composite”).
  // Required to provide a clear material classification.
  type: z
    .string()
    .min(1, "Type is required")
    .max(100, "Type cannot exceed 100 characters"),

  // Optional manufacturer name for documentation and traceability.
  manufacturer: z
    .string()
    .max(100, "Manufacturer cannot exceed 100 characters")
    .optional(),

  // Optional descriptive metadata about the material.
  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});

// Validation schema for updating a Material entity.
// Partial schema allows updating only the provided fields.
export const updateMaterialSchema = createMaterialSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateMaterialInput = z.infer<typeof createMaterialSchema>;
export type UpdateMaterialInput = z.infer<typeof updateMaterialSchema>;
