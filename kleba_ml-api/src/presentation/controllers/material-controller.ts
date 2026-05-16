import { Request, Response } from "express";
import { MaterialRepository } from "../../infrastructure/repositories/material-repository";
import {
  CreateMaterial,
  GetMaterialById,
  UpdateMaterial,
  DeleteMaterial,
  ListMaterials,
  GetMaterialHistory,
} from "../../application/use-cases/material-use-cases";
import {
  CreateMaterialInput,
  UpdateMaterialInput,
} from "../../domain/zod-schemas/material-zod-schema";

export class MaterialController {
  // Repository providing persistence operations for Material entities.
  private repository = new MaterialRepository();

  // Creates a Material entity and persists it using the corresponding use case.
  async createMaterial(
    req: Request<{}, {}, CreateMaterialInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Event store injected via middleware
    const useCase = new CreateMaterial(this.repository, eventStore);
    const material = await useCase.execute(req.body);
    res.status(201).json({ result: material });
  }

  // Retrieves a Material entity by its unique identifier.
  async getMaterialById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const material = await new GetMaterialById(this.repository).execute(id);
    res.status(200).json({ result: material });
  }

  // Applies partial updates to an existing Material entity.
  async updateMaterial(
    req: Request<{ id: string }, {}, UpdateMaterialInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateMaterial(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a Material entity from the database based on its ID.
  async deleteMaterial(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteMaterial(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Material entities stored in the database.
  async listMaterials(_req: Request, res: Response) {
    const materials = await new ListMaterials(this.repository).execute();
    res.status(200).json({ result: materials });
  }

  // Retrieves the event-sourced change history for a specific Material entity.
  async getMaterialHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetMaterialHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
