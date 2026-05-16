import { z } from "zod";

// Validation schema for creating a new Glue entity.
// Follows the MaterialComponent structure shared across material-related domain objects.
export const createGlueSchema = z.object({
  // Functional type of the glue (e.g., "Epoxy", "Polyurethane").
  type: z
    .string()
    .min(1, "Type is required")
    .max(100, "Type cannot exceed 100 characters"),

  // Optional manufacturer information for traceability.
  manufacturer: z
    .string()
    .max(100, "Manufacturer cannot exceed 100 characters")
    .optional(),

  // Optional descriptive metadata (e.g., composition, application notes).
  description: z
    .string()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});

// Validation schema for updating a Glue entity.
// Partial schema allows updating only selected fields.
export const updateGlueSchema = createGlueSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateGlueInput = z.infer<typeof createGlueSchema>;
export type UpdateGlueInput = z.infer<typeof updateGlueSchema>;
