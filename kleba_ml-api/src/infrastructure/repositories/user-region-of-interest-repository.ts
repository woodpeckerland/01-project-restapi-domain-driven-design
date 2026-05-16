import { db } from "../db/singleton-db";
import { userRegionOfInterest } from "../drizzle-schemas/user-region-of-interest";
import { UserRegionOfInterest } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserRegionOfInterest value object.
// Provides typed CRUD operations for user–ROI associations via BaseRepository.
export class UserRegionOfInterestRepository extends BaseRepository<
  UserRegionOfInterest,
  typeof userRegionOfInterest
> {
  // Drizzle table reference associated with this repository.
  protected table = userRegionOfInterest;

  constructor() {
    // Injects the shared DB instance and sets the repository label for logging and errors.
    super(db, "UserRegionOfInterest");
  }
}
