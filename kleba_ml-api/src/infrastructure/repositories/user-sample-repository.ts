import { db } from "../db/singleton-db";
import { userSample } from "../drizzle-schemas/user-sample";
import { UserSample } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserSample value object.
// Provides typed CRUD operations for user–sample associations through BaseRepository.
export class UserSampleRepository extends BaseRepository<
  UserSample,
  typeof userSample
> {
  // Drizzle table reference used internally by the base repository.
  protected table = userSample;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging.
    super(db, "UserSample");
  }
}
