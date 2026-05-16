import { db } from "../db/singleton-db";
import { project } from "../drizzle-schemas/project";
import { Project } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Project entity.
// Provides typed CRUD operations through the shared BaseRepository logic.
export class ProjectRepository extends BaseRepository<Project, typeof project> {
  // Drizzle table reference used internally by the base class.
  protected table = project;

  constructor() {
    // Inject shared DB instance and configure logging for this repository.
    super(db, "Project");
  }
}
