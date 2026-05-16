import { Request, Response } from "express";
import { ClassificationRepository } from "../../infrastructure/repositories/classification-repository";
import {
  CreateClassification,
  GetClassificationById,
  UpdateClassification,
  DeleteClassification,
  ListClassifications,
  GetClassificationHistory,
} from "../../application/use-cases/classification-use-cases";
import {
  CreateClassificationInput,
  UpdateClassificationInput,
} from "../../domain/zod-schemas/classification-zod-schema";

export class ClassificationController {
  // Repository instance reused across all controller methods.
  private repository = new ClassificationRepository();

  // Creates a new Classification entity using the corresponding use case.
  async createClassification(
    req: Request<{}, {}, CreateClassificationInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Provided by middleware
    const useCase = new CreateClassification(this.repository, eventStore);
    const classification = await useCase.execute(req.body);
    res.status(201).json({ result: classification });
  }

  // Retrieves a Classification entity by its ID.
  async getClassificationById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id); // Convert path param to number
    const classification = await new GetClassificationById(
      this.repository
    ).execute(id);
    res.status(200).json({ result: classification });
  }

  // Updates an existing Classification using partial input data.
  async updateClassification(
    req: Request<{ id: string }, {}, UpdateClassificationInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateClassification(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a Classification entity by its ID.
  async deleteClassification(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteClassification(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Classification entities.
  async listClassifications(_req: Request, res: Response) {
    const classifications = await new ListClassifications(
      this.repository
    ).execute();
    res.status(200).json({ result: classifications });
  }

  // Returns all domain events related to a specific Classification.
  async getClassificationHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetClassificationHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
