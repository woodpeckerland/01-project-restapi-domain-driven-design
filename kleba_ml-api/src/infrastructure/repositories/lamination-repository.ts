import { db } from "../db/singleton-db";
import { lamination } from "../drizzle-schemas/lamination";
import { Lamination } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Lamination entity.
// Inherits CRUD functionality from BaseRepository and binds it to the lamination table.
export class LaminationRepository extends BaseRepository<
  Lamination,
  typeof lamination
> {
  // Drizzle table reference used by the base repository.
  protected table = lamination;

  constructor() {
    // Pass the shared DB instance and configure repository-specific logging.
    super(db, "Lamination");
  }
}
