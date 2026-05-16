import { z } from "zod";

// Validation schema for creating a new Region of Interest (ROI).
// Ensures that all required metadata and file resource URLs are well-formed.
export const createRegionOfInterestSchema = z.object({
  // Descriptive name of the ROI, often used in UI contexts.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),

  // URL pointing to the rendered ROI image.
  imgUrl: z.url("Invalid url"),

  // URL pointing to the SVG representation of the ROI (vector geometry).
  svgUrl: z.url("Invalid url"),

  // URL containing the JSON annotation payload (segmentation or polygon data).
  jsonUrl: z.url("Invalid url"),

  // Foreign key linking the ROI to its source image.
  imageId: z.number().int().positive(),
});

// Validation schema for updating a Region of Interest entity.
// Partial schema allows selective modification of fields.
export const updateRegionOfInterestSchema =
  createRegionOfInterestSchema.partial();

// Strongly typed DTO input structures used in controllers and use cases.
export type CreateRegionOfInterestInput = z.infer<
  typeof createRegionOfInterestSchema
>;
export type UpdateRegionOfInterestInput = z.infer<
  typeof updateRegionOfInterestSchema
>;
