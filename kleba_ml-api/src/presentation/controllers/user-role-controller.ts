import { Request, Response } from "express";
import { UserRoleRepository } from "../../infrastructure/repositories/user-role-repository";
import {
  CreateUserRole,
  GetUserRoleById,
  UpdateUserRole,
  DeleteUserRole,
  ListUserRoles,
  GetUserRoleHistory,
} from "../../application/use-cases/user-role-use-cases";
import {
  CreateUserRoleInput,
  UpdateUserRoleInput,
} from "../../domain/zod-schemas/user-role-zod-schema";

export class UserRoleController {
  // Repository providing persistence operations for user–role assignments.
  private repository = new UserRoleRepository();

  // Creates a new role assignment for a user
  // and stores the related domain event.
  async createUserRole(
    req: Request<{}, {}, CreateUserRoleInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserRole(this.repository, eventStore);
    const userRole = await useCase.execute(req.body);
    res.status(201).json({ result: userRole });
  }

  // Retrieves a specific user–role association by its identifier.
  async getUserRoleById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const userRole = await new GetUserRoleById(this.repository).execute(id);
    res.status(200).json({ result: userRole });
  }

  // Updates an existing user–role assignment
  // and records the change as a domain event.
  async updateUserRole(
    req: Request<{ id: string }, {}, UpdateUserRoleInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserRole(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes an existing user–role mapping.
  async deleteUserRole(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUserRole(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all stored user–role associations.
  async listUserRoles(_req: Request, res: Response) {
    const userRoles = await new ListUserRoles(this.repository).execute();
    res.status(200).json({ result: userRoles });
  }

  // Fetches the complete event history for the specified user–role aggregate.
  async getUserRoleHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserRoleHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
