import { Request, Response } from "express";
import { ProjectRepository } from "../../infrastructure/repositories/project-repository";
import {
  CreateProject,
  GetProjectById,
  UpdateProject,
  DeleteProject,
  ListProjects,
  GetProjectHistory,
} from "../../application/use-cases/project-use-cases";
import {
  CreateProjectInput,
  UpdateProjectInput,
} from "../../domain/zod-schemas/project-zod-schema";

export class ProjectController {
  // Repository responsible for data access operations on Project entities.
  private repository = new ProjectRepository();

  // Creates a new Project entity using the corresponding use case.
  async createProject(req: Request<{}, {}, CreateProjectInput>, res: Response) {
    const eventStore = req.eventStore!; // Injected event store for auditing
    const useCase = new CreateProject(this.repository, eventStore);
    const project = await useCase.execute(req.body);
    res.status(201).json({ result: project });
  }

  // Retrieves a single Project entity by its numeric identifier.
  async getProjectById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const project = await new GetProjectById(this.repository).execute(id);
    res.status(200).json({ result: project });
  }

  // Updates the Project entity with the given identifier.
  async updateProject(
    req: Request<{ id: string }, {}, UpdateProjectInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateProject(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a Project entity from the database.
  async deleteProject(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteProject(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all stored Projects.
  async listProjects(_req: Request, res: Response) {
    const projects = await new ListProjects(this.repository).execute();
    res.status(200).json({ result: projects });
  }

  // Retrieves event history for the specified Project entity.
  async getProjectHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetProjectHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
