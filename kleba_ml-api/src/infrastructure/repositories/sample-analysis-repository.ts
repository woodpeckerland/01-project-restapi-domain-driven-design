import { db } from "../db/singleton-db";
import { sampleAnalysis } from "../drizzle-schemas/sample-analysis";
import { SampleAnalysis } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the SampleAnalysis value object.
// Provides typed CRUD operations by leveraging the shared BaseRepository implementation.
export class SampleAnalysisRepository extends BaseRepository<
  SampleAnalysis,
  typeof sampleAnalysis
> {
  // Drizzle table reference bound to this repository.
  protected table = sampleAnalysis;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging.
    super(db, "SampleAnalysis");
  }
}
