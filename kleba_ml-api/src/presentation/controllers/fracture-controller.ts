import { Request, Response } from "express";
import { FractureRepository } from "../../infrastructure/repositories/fracture-repository";
import {
  CreateFracture,
  GetFractureById,
  UpdateFracture,
  DeleteFracture,
  ListFractures,
  GetFractureHistory,
} from "../../application/use-cases/fracture-use-cases";
import {
  CreateFractureInput,
  UpdateFractureInput,
} from "../../domain/zod-schemas/fracture-zod-schema";

export class FractureController {
  // Repository instance reused across all controller methods.
  private repository = new FractureRepository();

  // Creates a new Fracture entity using the corresponding use case.
  async createFracture(
    req: Request<{}, {}, CreateFractureInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Provided by middleware
    const useCase = new CreateFracture(this.repository, eventStore);
    const fracture = await useCase.execute(req.body);
    res.status(201).json({ result: fracture });
  }

  // Retrieves a Fracture entity by its ID.
  async getFractureById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id); // Convert path parameter
    const fracture = await new GetFractureById(this.repository).execute(id);
    res.status(200).json({ result: fracture });
  }

  // Updates an existing Fracture entity using partial input data.
  async updateFracture(
    req: Request<{ id: string }, {}, UpdateFractureInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateFracture(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a Fracture entity by its ID.
  async deleteFracture(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteFracture(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Fracture entities.
  async listFractures(_req: Request, res: Response) {
    const fractures = await new ListFractures(this.repository).execute();
    res.status(200).json({ result: fractures });
  }

  // Returns all domain events related to a specific Fracture.
  async getFractureHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetFractureHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
