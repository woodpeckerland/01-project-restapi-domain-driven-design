import { Request, Response } from "express";
import { SampleRepository } from "../../infrastructure/repositories/sample-repository";
import {
  CreateSample,
  GetSampleById,
  UpdateSample,
  DeleteSample,
  ListSamples,
  GetSampleHistory,
} from "../../application/use-cases/sample-use-cases";
import {
  CreateSampleInput,
  UpdateSampleInput,
} from "../../domain/zod-schemas/sample-zod-schema";

export class SampleController {
  // Repository handling persistence operations for Sample entities.
  private repository = new SampleRepository();

  // Creates a new Sample entity and persists the corresponding domain events.
  async createSample(req: Request<{}, {}, CreateSampleInput>, res: Response) {
    const eventStore = req.eventStore!;
    const useCase = new CreateSample(this.repository, eventStore);
    const sample = await useCase.execute(req.body);
    res.status(201).json({ result: sample });
  }

  // Retrieves a Sample entity by its numeric identifier.
  async getSampleById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const sample = await new GetSampleById(this.repository).execute(id);
    res.status(200).json({ result: sample });
  }

  // Applies partial updates to a Sample entity and logs the changes via domain events.
  async updateSample(
    req: Request<{ id: string }, {}, UpdateSampleInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateSample(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a Sample entity from the persistence layer.
  async deleteSample(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteSample(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Sample entities stored in the database.
  async listSamples(_req: Request, res: Response) {
    const samples = await new ListSamples(this.repository).execute();
    res.status(200).json({ result: samples });
  }

  // Returns the event history related to a specific Sample aggregate.
  async getSampleHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetSampleHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
