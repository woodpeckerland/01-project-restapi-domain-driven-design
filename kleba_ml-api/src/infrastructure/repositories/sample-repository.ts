import { db } from "../db/singleton-db";
import { sample } from "../drizzle-schemas/sample";
import { Sample } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Sample entity.
// Extends BaseRepository to provide typed CRUD operations for sample records.
export class SampleRepository extends BaseRepository<Sample, typeof sample> {
  // Drizzle table reference used by the base repository.
  protected table = sample;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging.
    super(db, "Sample");
  }
}
