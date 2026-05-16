import { db } from "../db/singleton-db";
import { user } from "../drizzle-schemas/user";
import { User } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the User entity.
// Extends BaseRepository to provide typed CRUD operations for user records.
export class UserRepository extends BaseRepository<User, typeof user> {
  // Drizzle table reference used internally by the base repository.
  protected table = user;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging.
    super(db, "User");
  }
}
