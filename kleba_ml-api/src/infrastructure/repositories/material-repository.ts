import { db } from "../db/singleton-db";
import { material } from "../drizzle-schemas/material";
import { Material } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Material entity.
// Provides typed CRUD operations by extending the BaseRepository abstraction.
export class MaterialRepository extends BaseRepository<
  Material,
  typeof material
> {
  // Drizzle table reference used internally by the base class.
  protected table = material;

  constructor() {
    // Inject shared DB instance and set up repository-specific logging context.
    super(db, "Material");
  }
}
