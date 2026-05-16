import { Request, Response } from "express";
import { UserAnalysisRepository } from "../../infrastructure/repositories/user-analysis-repository";
import {
  CreateUserAnalysis,
  GetUserAnalysisById,
  UpdateUserAnalysis,
  DeleteUserAnalysis,
  ListUserAnalyses,
  GetUserAnalysisHistory,
} from "../../application/use-cases/user-analysis-use-cases";
import {
  CreateUserAnalysisInput,
  UpdateUserAnalysisInput,
} from "../../domain/zod-schemas/user-analysis-zod-schema";

export class UserAnalysisController {
  // Repository responsible for persistence logic related to UserAnalysis value objects.
  private repository = new UserAnalysisRepository();

  // Creates a new UserAnalysis link and records the corresponding domain event.
  async createUserAnalysis(
    req: Request<{}, {}, CreateUserAnalysisInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserAnalysis(this.repository, eventStore);
    const userAnalysis = await useCase.execute(req.body);
    res.status(201).json({ result: userAnalysis });
  }

  // Retrieves a single UserAnalysis entry by its unique identifier.
  async getUserAnalysisById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const userAnalysis = await new GetUserAnalysisById(this.repository).execute(
      id
    );
    res.status(200).json({ result: userAnalysis });
  }

  // Updates a UserAnalysis entry and logs the change via the event store.
  async updateUserAnalysis(
    req: Request<{ id: string }, {}, UpdateUserAnalysisInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserAnalysis(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a UserAnalysis entry and returns a status code indicating success.
  async deleteUserAnalysis(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUserAnalysis(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all UserAnalysis records stored in the system.
  async listUserAnalyses(_req: Request, res: Response) {
    const userAnalyses = await new ListUserAnalyses(this.repository).execute();
    res.status(200).json({ result: userAnalyses });
  }

  // Retrieves all domain events associated with a specific UserAnalysis aggregate.
  async getUserAnalysisHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserAnalysisHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
