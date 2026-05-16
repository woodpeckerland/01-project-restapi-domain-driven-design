import { Request, Response } from "express";
import { LaminationRepository } from "../../infrastructure/repositories/lamination-repository";
import {
  CreateLamination,
  GetLaminationById,
  UpdateLamination,
  DeleteLamination,
  ListLaminations,
  GetLaminationHistory,
} from "../../application/use-cases/lamination-use-cases";
import {
  CreateLaminationInput,
  UpdateLaminationInput,
} from "../../domain/zod-schemas/lamination-zod-schema";

export class LaminationController {
  // Repository providing persistence operations for Lamination entities.
  private repository = new LaminationRepository();

  // Creates a Lamination entity and persists it using the relevant use case.
  async createLamination(
    req: Request<{}, {}, CreateLaminationInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Event store injected via middleware
    const useCase = new CreateLamination(this.repository, eventStore);
    const lamination = await useCase.execute(req.body);
    res.status(201).json({ result: lamination });
  }

  // Retrieves a Lamination entity by its unique identifier.
  async getLaminationById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const lamination = await new GetLaminationById(this.repository).execute(id);
    res.status(200).json({ result: lamination });
  }

  // Applies partial updates to an existing Lamination entity.
  async updateLamination(
    req: Request<{ id: string }, {}, UpdateLaminationInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateLamination(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a Lamination entity from the system based on its ID.
  async deleteLamination(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteLamination(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Lamination entities stored in the database.
  async listLaminations(_req: Request, res: Response) {
    const laminations = await new ListLaminations(this.repository).execute();
    res.status(200).json({ result: laminations });
  }

  // Retrieves the event-sourced history for a specific Lamination entity.
  async getLaminationHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetLaminationHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
