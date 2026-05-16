import { Request, Response } from "express";
import { UserRepository } from "../../infrastructure/repositories/user-repository";
import {
  CreateUser,
  GetUserById,
  UpdateUser,
  DeleteUser,
  ListUsers,
  GetUserHistory,
} from "../../application/use-cases/user-use-cases";
import {
  CreateUserInput,
  UpdateUserInput,
} from "../../domain/zod-schemas/user-zod-schema";

export class UserController {
  // Repository handling persistence operations for User entities.
  private repository = new UserRepository();

  // Creates a new User entity and records the creation event.
  async createUser(req: Request<{}, {}, CreateUserInput>, res: Response) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUser(this.repository, eventStore);
    const user = await useCase.execute(req.body);
    res.status(201).json({ result: user });
  }

  // Retrieves a User entity by its identifier.
  async getUserById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const user = await new GetUserById(this.repository).execute(id);
    res.status(200).json({ result: user });
  }

  // Updates an existing User entity and logs the change through the event store.
  async updateUser(
    req: Request<{ id: string }, {}, UpdateUserInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUser(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a User entity based on its ID.
  async deleteUser(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUser(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all User entities stored in the system.
  async listUsers(_req: Request, res: Response) {
    const users = await new ListUsers(this.repository).execute();
    res.status(200).json({ result: users });
  }

  // Retrieves the complete event history for a specific User entity.
  async getUserHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
