import { db } from "../db/singleton-db";
import { userAnalysis } from "../drizzle-schemas/user-analysis";
import { UserAnalysis } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserAnalysis value object.
// Extends BaseRepository to provide typed CRUD operations for user–analysis associations.
export class UserAnalysisRepository extends BaseRepository<
  UserAnalysis,
  typeof userAnalysis
> {
  // Drizzle table reference used internally by the base repository.
  protected table = userAnalysis;

  constructor() {
    // Inject the shared database instance and configure repository-specific logging.
    super(db, "UserAnalysis");
  }
}
