import { db } from "../db/singleton-db";
import { team } from "../drizzle-schemas/team";
import { Team } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Team entity.
// Provides typed CRUD operations via BaseRepository.
export class TeamRepository extends BaseRepository<Team, typeof team> {
  // Drizzle table reference bound to this repository.
  protected table = team;

  constructor() {
    // Inject shared DB instance and configure repository context.
    super(db, "Team");
  }
}
