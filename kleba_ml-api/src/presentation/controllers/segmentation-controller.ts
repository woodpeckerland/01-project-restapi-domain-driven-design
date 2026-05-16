import { Request, Response } from "express";
import { SegmentationRepository } from "../../infrastructure/repositories/segmentation-repository";
import {
  CreateSegmentation,
  GetSegmentationById,
  UpdateSegmentation,
  DeleteSegmentation,
  ListSegmentations,
  GetSegmentationHistory,
} from "../../application/use-cases/segmentation-use-cases";
import {
  CreateSegmentationInput,
  UpdateSegmentationInput,
} from "../../domain/zod-schemas/segmentation-zod-schema";

export class SegmentationController {
  // Repository responsible for persistence operations related to Segmentation entities.
  private repository = new SegmentationRepository();

  // Creates a new Segmentation entity and persists related domain events.
  async createSegmentation(
    req: Request<{}, {}, CreateSegmentationInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateSegmentation(this.repository, eventStore);
    const segmentation = await useCase.execute(req.body);
    res.status(201).json({ result: segmentation });
  }

  // Retrieves a Segmentation entity by its unique identifier.
  async getSegmentationById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const segmentation = await new GetSegmentationById(this.repository).execute(
      id
    );
    res.status(200).json({ result: segmentation });
  }

  // Updates an existing Segmentation entity and logs the modification via domain events.
  async updateSegmentation(
    req: Request<{ id: string }, {}, UpdateSegmentationInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateSegmentation(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a Segmentation entity from the database.
  async deleteSegmentation(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteSegmentation(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Segmentation entities available in the system.
  async listSegmentations(_req: Request, res: Response) {
    const segmentations = await new ListSegmentations(
      this.repository
    ).execute();
    res.status(200).json({ result: segmentations });
  }

  // Retrieves event history for a specific Segmentation aggregate.
  async getSegmentationHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetSegmentationHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
