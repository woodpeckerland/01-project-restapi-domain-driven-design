import { db } from "../db/singleton-db";
import { userNote } from "../drizzle-schemas/user-note";
import { UserNote } from "../../domain/value-objects/value-objects";
import { BaseRepository } from "./base-repository";

// Repository for the UserNote value object.
// Extends BaseRepository to provide typed CRUD operations for user–note associations.
export class UserNoteRepository extends BaseRepository<
  UserNote,
  typeof userNote
> {
  // Drizzle table reference used internally by the base repository.
  protected table = userNote;

  constructor() {
    // Inject shared DB instance and set up repository-specific logging context.
    super(db, "UserNote");
  }
}
