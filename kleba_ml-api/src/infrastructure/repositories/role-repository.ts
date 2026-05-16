import { db } from "../db/singleton-db";
import { role } from "../drizzle-schemas/role";
import { Role } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Role entity.
// Extends BaseRepository to provide typed CRUD operations for role data.
export class RoleRepository extends BaseRepository<Role, typeof role> {
  // Drizzle table reference used internally by the base class.
  protected table = role;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "Role");
  }
}
