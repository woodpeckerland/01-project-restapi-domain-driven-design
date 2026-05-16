import { Request, Response } from "express";
import { GlueRepository } from "../../infrastructure/repositories/glue-repository";
import {
  CreateGlue,
  GetGlueById,
  UpdateGlue,
  DeleteGlue,
  ListGlues,
  GetGlueHistory,
} from "../../application/use-cases/glue-use-cases";
import {
  CreateGlueInput,
  UpdateGlueInput,
} from "../../domain/zod-schemas/glue-zod-schema";

export class GlueController {
  // Repository instance providing access to the glue table.
  private repository = new GlueRepository();

  // Creates a new Glue entity and persists it using the domain use case.
  async createGlue(req: Request<{}, {}, CreateGlueInput>, res: Response) {
    const eventStore = req.eventStore!; // Injected via middleware
    const useCase = new CreateGlue(this.repository, eventStore);
    const glue = await useCase.execute(req.body);
    res.status(201).json({ result: glue });
  }

  // Fetches a single Glue entity by its unique identifier.
  async getGlueById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const glue = await new GetGlueById(this.repository).execute(id);
    res.status(200).json({ result: glue });
  }

  // Updates an existing Glue entity using partial update input.
  async updateGlue(
    req: Request<{ id: string }, {}, UpdateGlueInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateGlue(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a Glue entity by ID if it exists.
  async deleteGlue(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteGlue(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Glue entities available in the system.
  async listGlues(_req: Request, res: Response) {
    const glues = await new ListGlues(this.repository).execute();
    res.status(200).json({ result: glues });
  }

  // Retrieves the event history associated with a specific Glue entity.
  async getGlueHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetGlueHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
