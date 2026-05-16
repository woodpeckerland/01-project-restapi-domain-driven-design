import { z } from "zod";

// Validation schema for creating a new Segmentation entity.
// Represents the segmentation output of an ROI, including multiple representation formats.
export const createSegmentationSchema = z.object({
  // Human-readable name for the segmentation.
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name cannot exceed 100 characters"),

  // URL pointing to the segmentation image raster representation.
  imgUrl: z.url("Invalid URL for imgUrl"),

  // Optional SVG representation of the segmentation (vector format).
  svgUrl: z.url("Invalid URL for svgUrl").optional(),

  // Required URL pointing to the JSON version of the segmentation data
  // (e.g. polygon definitions, masks, metadata).
  jsonUrl: z.url("Invalid URL for jsonUrl"),

  // Foreign key linking this segmentation to its source Region of Interest (ROI).
  regionOfInterestId: z.number().int().positive(),
});

// Validation schema for updating a Segmentation entity.
// Partial schema allows updating only provided fields.
export const updateSegmentationSchema = createSegmentationSchema.partial();

// Strongly typed DTO structures used in controllers and use cases.
export type CreateSegmentationInput = z.infer<typeof createSegmentationSchema>;
export type UpdateSegmentationInput = z.infer<typeof updateSegmentationSchema>;
