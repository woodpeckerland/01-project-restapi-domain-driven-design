import { Request, Response } from "express";
import { TeamRepository } from "../../infrastructure/repositories/team-repository";
import {
  CreateTeam,
  GetTeamById,
  UpdateTeam,
  DeleteTeam,
  ListTeams,
  GetTeamHistory,
} from "../../application/use-cases/team-use-cases";
import {
  CreateTeamInput,
  UpdateTeamInput,
} from "../../domain/zod-schemas/team-zod-schema";

export class TeamController {
  // Repository responsible for persistence operations related to Team entities.
  private repository = new TeamRepository();

  // Creates a new Team entity and persists related domain events.
  async createTeam(req: Request<{}, {}, CreateTeamInput>, res: Response) {
    const eventStore = req.eventStore!;
    const useCase = new CreateTeam(this.repository, eventStore);
    const team = await useCase.execute(req.body);
    res.status(201).json({ result: team });
  }

  // Retrieves a Team entity by its unique identifier.
  async getTeamById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const team = await new GetTeamById(this.repository).execute(id);
    res.status(200).json({ result: team });
  }

  // Updates an existing Team entity and logs the change through the event store.
  async updateTeam(
    req: Request<{ id: string }, {}, UpdateTeamInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateTeam(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Permanently removes a Team entity from the database.
  async deleteTeam(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteTeam(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Team entities available in the system.
  async listTeams(_req: Request, res: Response) {
    const teams = await new ListTeams(this.repository).execute();
    res.status(200).json({ result: teams });
  }

  // Retrieves event history for a specific Team aggregate.
  async getTeamHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetTeamHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
