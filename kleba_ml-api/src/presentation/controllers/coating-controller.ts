import { Request, Response } from "express";
import { CoatingRepository } from "../../infrastructure/repositories/coating-repository";
import {
  CreateCoating,
  GetCoatingById,
  UpdateCoating,
  DeleteCoating,
  ListCoatings,
  GetCoatingHistory,
} from "../../application/use-cases/coating-use-cases";
import {
  CreateCoatingInput,
  UpdateCoatingInput,
} from "../../domain/zod-schemas/coating-zod-schema";

export class CoatingController {
  // Repository instance reused across all controller methods.
  private repository = new CoatingRepository();

  // Creates a new Coating entity using the corresponding use case.
  async createCoating(req: Request<{}, {}, CreateCoatingInput>, res: Response) {
    const eventStore = req.eventStore!; // Provided by middleware
    const useCase = new CreateCoating(this.repository, eventStore);
    const coating = await useCase.execute(req.body);
    res.status(201).json({ result: coating });
  }

  // Retrieves a Coating entity by its ID.
  async getCoatingById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id); // Convert path parameter
    const coating = await new GetCoatingById(this.repository).execute(id);
    res.status(200).json({ result: coating });
  }

  // Updates an existing Coating entity using partial input data.
  async updateCoating(
    req: Request<{ id: string }, {}, UpdateCoatingInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateCoating(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a Coating entity by its ID.
  async deleteCoating(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteCoating(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Coating entities.
  async listCoatings(_req: Request, res: Response) {
    const coatings = await new ListCoatings(this.repository).execute();
    res.status(200).json({ result: coatings });
  }

  // Returns all domain events related to a specific Coating.
  async getCoatingHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetCoatingHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
