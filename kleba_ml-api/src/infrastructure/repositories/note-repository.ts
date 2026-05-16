import { db } from "../db/singleton-db";
import { note } from "../drizzle-schemas/note";
import { Note } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Note entity.
// Extends BaseRepository to provide typed CRUD operations for note records.
export class NoteRepository extends BaseRepository<Note, typeof note> {
  // Drizzle table reference used internally by the base class.
  protected table = note;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "Note");
  }
}
