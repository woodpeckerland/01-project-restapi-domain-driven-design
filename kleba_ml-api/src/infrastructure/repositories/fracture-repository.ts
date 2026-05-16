import { db } from "../db/singleton-db";
import { fracture } from "../drizzle-schemas/fracture";
import { Fracture } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Fracture entity.
// Extends BaseRepository to provide typed CRUD operations for fracture data.
export class FractureRepository extends BaseRepository<
  Fracture,
  typeof fracture
> {
  // Drizzle table reference used internally by the base repository.
  protected table = fracture;

  constructor() {
    // Inject shared database instance and configure logging context.
    super(db, "Fracture");
  }
}
