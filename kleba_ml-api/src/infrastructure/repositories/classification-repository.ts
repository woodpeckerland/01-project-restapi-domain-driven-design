import { db } from "../db/singleton-db";
import { classification } from "../drizzle-schemas/classification";
import { Classification } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Classification entity.
// Inherits CRUD behavior from BaseRepository and binds it to the classification table.
export class ClassificationRepository extends BaseRepository<
  Classification,
  typeof classification
> {
  // Drizzle table definition used by the base class.
  protected table = classification;

  constructor() {
    // Provide the shared database instance and a label for logging/error messages.
    super(db, "Classification");
  }
}
