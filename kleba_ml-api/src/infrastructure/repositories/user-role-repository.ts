import { db } from "../db/singleton-db";
import { userRole } from "../drizzle-schemas/user-role";
import { UserRole } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserRole value object.
// Provides typed CRUD operations for user–role associations via BaseRepository.
export class UserRoleRepository extends BaseRepository<
  UserRole,
  typeof userRole
> {
  // Drizzle table reference bound to this repository.
  protected table = userRole;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "UserRole");
  }
}
