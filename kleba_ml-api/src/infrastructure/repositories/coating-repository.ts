import { db } from "../db/singleton-db";
import { coating } from "../drizzle-schemas/coating";
import { Coating } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Coating entity.
// Provides typed CRUD operations by extending the shared BaseRepository.
export class CoatingRepository extends BaseRepository<Coating, typeof coating> {
  // Drizzle table mapped to this repository.
  protected table = coating;

  constructor() {
    // Inject shared database instance and configure logging context.
    super(db, "Coating");
  }
}
