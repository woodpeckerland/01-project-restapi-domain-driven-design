import { db } from "../db/singleton-db";
import { userSegmentation } from "../drizzle-schemas/user-segmentation";
import { UserSegmentation } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserSegmentation value object.
// Provides typed CRUD operations for user–segmentation associations via BaseRepository.
export class UserSegmentationRepository extends BaseRepository<
  UserSegmentation,
  typeof userSegmentation
> {
  // Drizzle table reference used internally by the base repository.
  protected table = userSegmentation;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "UserSegmentation");
  }
}
