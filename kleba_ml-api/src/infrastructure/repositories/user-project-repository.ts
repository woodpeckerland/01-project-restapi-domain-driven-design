import { db } from "../db/singleton-db";
import { userProject } from "../drizzle-schemas/user-project";
import { UserProject } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserProject value object.
// Provides typed CRUD operations for user–project associations through BaseRepository.
export class UserProjectRepository extends BaseRepository<
  UserProject,
  typeof userProject
> {
  // Drizzle table reference bound to this join-table repository.
  protected table = userProject;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "UserProject");
  }
}
