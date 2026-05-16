import { Request, Response } from "express";
import { UserRegionOfInterestRepository } from "../../infrastructure/repositories/user-region-of-interest-repository";
import {
  CreateUserRegionOfInterest,
  GetUserRegionOfInterestById,
  UpdateUserRegionOfInterest,
  DeleteUserRegionOfInterest,
  ListUserRegionsOfInterest,
  GetUserRegionOfInterestHistory,
} from "../../application/use-cases/user-region-of-interest-use-cases";
import {
  CreateUserRegionOfInterestInput,
  UpdateUserRegionOfInterestInput,
} from "../../domain/zod-schemas/user-region-of-interest-schema";

export class UserRegionOfInterestController {
  // Repository providing persistence operations for user-to-region-of-interest mappings.
  private repository = new UserRegionOfInterestRepository();

  // Creates a new association between a user and a region of interest
  // and stores the corresponding domain event.
  async createUserRegionOfInterest(
    req: Request<{}, {}, CreateUserRegionOfInterestInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserRegionOfInterest(this.repository, eventStore);
    const userRegionOfInterest = await useCase.execute(req.body);
    res.status(201).json({ result: userRegionOfInterest });
  }

  // Fetches a user–region-of-interest association by its identifier.
  async getUserRegionOfInterestById(
    req: Request<{ id: string }>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const userRegionOfInterest = await new GetUserRegionOfInterestById(
      this.repository
    ).execute(id);
    res.status(200).json({ result: userRegionOfInterest });
  }

  // Updates an existing user–region-of-interest link
  // and records the update as an event.
  async updateUserRegionOfInterest(
    req: Request<{ id: string }, {}, UpdateUserRegionOfInterestInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserRegionOfInterest(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes an existing user–region-of-interest assignment.
  async deleteUserRegionOfInterest(
    req: Request<{ id: string }>,
    res: Response
  ) {
    const id = Number(req.params.id);
    await new DeleteUserRegionOfInterest(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all stored user–region-of-interest associations.
  async listUserRegionsOfInterest(_req: Request, res: Response) {
    const userRegionsOfInterest = await new ListUserRegionsOfInterest(
      this.repository
    ).execute();
    res.status(200).json({ result: userRegionsOfInterest });
  }

  // Retrieves the event history for the specified association aggregate.
  async getUserRegionOfInterestHistory(
    req: Request<{ id: string }>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserRegionOfInterestHistory(
      eventStore
    ).execute(id);
    res.status(200).json({ result: history });
  }
}
