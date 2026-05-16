import { Request, Response } from "express";
import { UserProjectRepository } from "../../infrastructure/repositories/user-project-repository";
import {
  CreateUserProject,
  GetUserProjectById,
  UpdateUserProject,
  DeleteUserProject,
  ListUserProjects,
  GetUserProjectHistory,
} from "../../application/use-cases/user-project-use-cases";
import {
  CreateUserProjectInput,
  UpdateUserProjectInput,
} from "../../domain/zod-schemas/user-project-zod-schema";

export class UserProjectController {
  // Repository providing persistence operations for UserProject associations.
  private repository = new UserProjectRepository();

  // Creates a new UserProject link and persists the corresponding domain event.
  async createUserProject(
    req: Request<{}, {}, CreateUserProjectInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserProject(this.repository, eventStore);
    const userProject = await useCase.execute(req.body);
    res.status(201).json({ result: userProject });
  }

  // Retrieves a specific UserProject association by its ID.
  async getUserProjectById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const result = await new GetUserProjectById(this.repository).execute(id);
    res.status(200).json({ result });
  }

  // Updates an existing UserProject association and logs the change via event store.
  async updateUserProject(
    req: Request<{ id: string }, {}, UpdateUserProjectInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserProject(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a UserProject association using its identifier.
  async deleteUserProject(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUserProject(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all UserProject associations stored in the system.
  async listUserProjects(_req: Request, res: Response) {
    const userProjects = await new ListUserProjects(this.repository).execute();
    res.status(200).json({ result: userProjects });
  }

  // Retrieves the event history for the specified UserProject aggregate.
  async getUserProjectHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserProjectHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
