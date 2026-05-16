import { Request, Response } from "express";
import { AnalysisRepository } from "../../infrastructure/repositories/analysis-repository";
import {
  CreateAnalysis,
  GetAnalysisById,
  UpdateAnalysis,
  DeleteAnalysis,
  ListAnalyses,
  GetAnalysisHistory,
} from "../../application/use-cases/analysis-use-cases";
import {
  CreateAnalysisInput,
  UpdateAnalysisInput,
} from "../../domain/zod-schemas/analysis-zod-schema";

export class AnalysisController {
  // Repository instance reused across all controller methods.
  private repository = new AnalysisRepository();

  // Handles creation of a new Analysis entity using the corresponding use case.
  async createAnalysis(
    req: Request<{}, {}, CreateAnalysisInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Provided by middleware
    const useCase = new CreateAnalysis(this.repository, eventStore);
    const analysis = await useCase.execute(req.body);
    res.status(201).json({ result: analysis });
  }

  // Retrieves a single Analysis entity by its ID.
  async getAnalysisById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const result = await new GetAnalysisById(this.repository).execute(id);
    res.status(200).json({ result });
  }

  // Updates an existing Analysis entity using partial data.
  async updateAnalysis(
    req: Request<{ id: string }, {}, UpdateAnalysisInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateAnalysis(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes an Analysis entity by its ID.
  async deleteAnalysis(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteAnalysis(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all Analysis entities.
  async listAnalyses(_req: Request, res: Response) {
    const analyses = await new ListAnalyses(this.repository).execute();
    res.status(200).json({ result: analyses });
  }

  // Returns all domain events related to a specific Analysis.
  async getAnalysisHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetAnalysisHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
