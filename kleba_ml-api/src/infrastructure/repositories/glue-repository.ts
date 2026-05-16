import { db } from "../db/singleton-db";
import { glue } from "../drizzle-schemas/glue";
import { Glue } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Glue entity.
// Provides typed CRUD operations by leveraging the BaseRepository abstraction.
export class GlueRepository extends BaseRepository<Glue, typeof glue> {
  // Drizzle table definition associated with this repository.
  protected table = glue;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "Glue");
  }
}
