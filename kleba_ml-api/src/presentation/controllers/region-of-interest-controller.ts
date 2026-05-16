import { Request, Response } from "express";
import { RegionOfInterestRepository } from "../../infrastructure/repositories/region-of-interest-repository";
import {
  CreateRegionOfInterest,
  GetRegionOfInterestById,
  UpdateRegionOfInterest,
  DeleteRegionOfInterest,
  ListRegionsOfInterest,
  GetRegionOfInterestHistory,
} from "../../application/use-cases/region-of-interest-use-cases";
import {
  CreateRegionOfInterestInput,
  UpdateRegionOfInterestInput,
} from "../../domain/zod-schemas/region-of-interest-zod-schema";

export class RegionOfInterestController {
  // Repository handling persistence and lookup for RegionOfInterest entities.
  private repository = new RegionOfInterestRepository();

  // Creates a new RegionOfInterest via the corresponding application use case.
  async createRegionOfInterest(
    req: Request<{}, {}, CreateRegionOfInterestInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Event store injected through middleware
    const useCase = new CreateRegionOfInterest(this.repository, eventStore);
    const regionOfInterest = await useCase.execute(req.body);
    res.status(201).json({ result: regionOfInterest });
  }

  // Retrieves a RegionOfInterest entity using its numeric identifier.
  async getRegionOfInterestById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const regionOfInterest = await new GetRegionOfInterestById(
      this.repository
    ).execute(id);
    res.status(200).json({ result: regionOfInterest });
  }

  // Updates an existing RegionOfInterest with validated request data.
  async updateRegionOfInterest(
    req: Request<{ id: string }, {}, UpdateRegionOfInterestInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateRegionOfInterest(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a RegionOfInterest from persistence.
  async deleteRegionOfInterest(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteRegionOfInterest(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all RegionOfInterest records stored in the database.
  async listRegionsOfInterest(_req: Request, res: Response) {
    const regionsOfInterest = await new ListRegionsOfInterest(
      this.repository
    ).execute();
    res.status(200).json({ result: regionsOfInterest });
  }

  // Retrieves the domain event history for the given RegionOfInterest entity.
  async getRegionOfInterestHistory(
    req: Request<{ id: string }>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetRegionOfInterestHistory(eventStore).execute(
      id
    );
    res.status(200).json({ result: history });
  }
}
