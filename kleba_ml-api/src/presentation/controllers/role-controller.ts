import { Request, Response } from "express";
import { RoleRepository } from "../../infrastructure/repositories/role-repository";
import {
  CreateRole,
  GetRoleById,
  UpdateRole,
  DeleteRole,
  ListRoles,
  GetRoleHistory,
} from "../../application/use-cases/role-use-cases";
import {
  CreateRoleInput,
  UpdateRoleInput,
} from "../../domain/zod-schemas/role-zod-schema";

export class RoleController {
  // Repository responsible for all persistence operations related to Role entities.
  private repository = new RoleRepository();

  // Creates a new Role using validated request data and emits domain events.
  async createRole(req: Request<{}, {}, CreateRoleInput>, res: Response) {
    const eventStore = req.eventStore!; // Event store attached by middleware
    const useCase = new CreateRole(this.repository, eventStore);
    const role = await useCase.execute(req.body);
    res.status(201).json({ result: role });
  }

  // Retrieves a single Role by its unique numeric identifier.
  async getRoleById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const role = await new GetRoleById(this.repository).execute(id);
    res.status(200).json({ result: role });
  }

  // Updates an existing Role entity with partial data from the request body.
  async updateRole(
    req: Request<{ id: string }, {}, UpdateRoleInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateRole(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a Role entity and returns no content on success.
  async deleteRole(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteRole(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Role records stored in the persistence layer.
  async listRoles(_req: Request, res: Response) {
    const roles = await new ListRoles(this.repository).execute();
    res.status(200).json({ result: roles });
  }

  // Fetches all domain events related to a specific Role entity.
  async getRoleHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetRoleHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
