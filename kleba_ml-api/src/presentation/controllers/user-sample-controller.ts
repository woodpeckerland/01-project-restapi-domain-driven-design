import { Request, Response } from "express";
import { UserSampleRepository } from "../../infrastructure/repositories/user-sample-repository";
import {
  CreateUserSample,
  GetUserSampleById,
  UpdateUserSample,
  DeleteUserSample,
  ListUserSamples,
  GetUserSampleHistory,
} from "../../application/use-cases/user-sample-use-cases";
import {
  CreateUserSampleInput,
  UpdateUserSampleInput,
} from "../../domain/zod-schemas/user-sample-zod-schema";

export class UserSampleController {
  // Repository handling persistence operations for user–sample assignments.
  private repository = new UserSampleRepository();

  // Creates a new association between a user and a sample.
  // The operation emits a corresponding domain event.
  async createUserSample(
    req: Request<{}, {}, CreateUserSampleInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserSample(this.repository, eventStore);
    const userSample = await useCase.execute(req.body);
    res.status(201).json({ result: userSample });
  }

  // Retrieves a specific user–sample relation by its identifier.
  async getUserSampleById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const userSample = await new GetUserSampleById(this.repository).execute(id);
    res.status(200).json({ result: userSample });
  }

  // Updates an existing user–sample mapping
  // and records the change in the event store.
  async updateUserSample(
    req: Request<{ id: string }, {}, UpdateUserSampleInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserSample(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a user–sample assignment.
  async deleteUserSample(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUserSample(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all stored user–sample relations.
  async listUserSamples(_req: Request, res: Response) {
    const userSamples = await new ListUserSamples(this.repository).execute();
    res.status(200).json({ result: userSamples });
  }

  // Fetches the full domain event history for a given user–sample aggregate.
  async getUserSampleHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserSampleHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
