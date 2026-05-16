import { db } from "../db/singleton-db";
import { segmentation } from "../drizzle-schemas/segmentation";
import { Segmentation } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Segmentation entity.
// Provides typed CRUD operations by extending the shared BaseRepository.
export class SegmentationRepository extends BaseRepository<
  Segmentation,
  typeof segmentation
> {
  // Drizzle table reference used internally by the base class.
  protected table = segmentation;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "Segmentation");
  }
}
