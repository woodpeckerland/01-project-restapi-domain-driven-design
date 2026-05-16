import { db } from "../db/singleton-db";
import { analysis } from "../drizzle-schemas/analysis";
import { Analysis } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Analysis entity.
// Extends BaseRepository to provide strongly typed CRUD operations.
export class AnalysisRepository extends BaseRepository<
  Analysis,
  typeof analysis
> {
  // Drizzle table reference used internally by the base class.
  protected table = analysis;

  constructor() {
    // Provide the shared DB instance and an entity label for logging and error messages.
    super(db, "Analysis");
  }
}
