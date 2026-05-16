import { Request, Response } from "express";
import { UserSegmentationRepository } from "../../infrastructure/repositories/user-segmentation-repository";
import {
  CreateUserSegmentation,
  GetUserSegmentationById,
  UpdateUserSegmentation,
  DeleteUserSegmentation,
  ListUserSegmentations,
  GetUserSegmentationHistory,
} from "../../application/use-cases/user-segmentation-use-cases";
import {
  CreateUserSegmentationInput,
  UpdateUserSegmentationInput,
} from "../../domain/zod-schemas/user-segmentation-zod-schema";

export class UserSegmentationController {
  // Repository handling persistence for user–segmentation associations.
  private repository = new UserSegmentationRepository();

  // Creates a new link between a user and a segmentation.
  // A domain event is persisted to track the creation.
  async createUserSegmentation(
    req: Request<{}, {}, CreateUserSegmentationInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserSegmentation(this.repository, eventStore);
    const userSegmentation = await useCase.execute(req.body);
    res.status(201).json({ result: userSegmentation });
  }

  // Loads a specific user–segmentation relation based on its identifier.
  async getUserSegmentationById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const userSegmentation = await new GetUserSegmentationById(
      this.repository
    ).execute(id);
    res.status(200).json({ result: userSegmentation });
  }

  // Updates an existing user–segmentation mapping
  // and records the update in the event store.
  async updateUserSegmentation(
    req: Request<{ id: string }, {}, UpdateUserSegmentationInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserSegmentation(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a specific user–segmentation association.
  async deleteUserSegmentation(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUserSegmentation(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all stored user–segmentation relations.
  async listUserSegmentations(_req: Request, res: Response) {
    const userSegmentations = await new ListUserSegmentations(
      this.repository
    ).execute();
    res.status(200).json({ result: userSegmentations });
  }

  // Retrieves all domain events belonging to a user–segmentation aggregate.
  async getUserSegmentationHistory(
    req: Request<{ id: string }>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserSegmentationHistory(eventStore).execute(
      id
    );
    res.status(200).json({ result: history });
  }
}
