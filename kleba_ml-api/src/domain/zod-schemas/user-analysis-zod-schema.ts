import { z } from "zod";

// Validation schema for creating a UserAnalysis link.
// Represents an association between a user and an analysis (e.g., ownership, authorship, activity).
export const createUserAnalysisSchema = z.object({
  // Foreign key referencing the user.
  userId: z.number().int().positive(),

  // Foreign key referencing the analysis.
  analysisId: z.number().int().positive(),
});

// Validation schema for updating a UserAnalysis entry.
// Partial schema supports updating only the provided fields.
export const updateUserAnalysisSchema = createUserAnalysisSchema.partial();

// Strongly typed DTOs used in controllers and use cases.
export type CreateUserAnalysisInput = z.infer<typeof createUserAnalysisSchema>;
export type UpdateUserAnalysisInput = z.infer<typeof updateUserAnalysisSchema>;
