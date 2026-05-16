import { z } from "zod";

// Validation schema for creating a SampleAnalysis link.
// Represents the association between a Sample and an Analysis.
export const createSampleAnalysisSchema = z.object({
  // Foreign key referencing the associated Sample entity.
  sampleId: z.number().int().positive(),

  // Foreign key referencing the associated Analysis entity.
  analysisId: z.number().int().positive(),
});

// Validation schema for updating a SampleAnalysis link.
// Partial schema allows modifying only the provided fields.
export const updateSampleAnalysisSchema = createSampleAnalysisSchema.partial();

// Strongly typed DTO structures used in controllers and use cases.
export type CreateSampleAnalysisInput = z.infer<
  typeof createSampleAnalysisSchema
>;
export type UpdateSampleAnalysisInput = z.infer<
  typeof updateSampleAnalysisSchema
>;
