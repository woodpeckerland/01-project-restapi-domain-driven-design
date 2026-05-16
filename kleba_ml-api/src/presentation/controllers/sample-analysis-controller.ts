import { Request, Response } from "express";
import { SampleAnalysisRepository } from "../../infrastructure/repositories/sample-analysis-repository";
import {
  CreateSampleAnalysis,
  GetSampleAnalysisById,
  UpdateSampleAnalysis,
  DeleteSampleAnalysis,
  ListSampleAnalyses,
  GetSampleAnalysisHistory,
} from "../../application/use-cases/sample-analysis-use-cases";
import {
  CreateSampleAnalysisInput,
  UpdateSampleAnalysisInput,
} from "../../domain/zod-schemas/sample-analysis-zod-schema";

export class SampleAnalysisController {
  // Repository responsible for all persistence operations regarding SampleAnalysis value objects.
  private repository = new SampleAnalysisRepository();

  // Creates a new SampleAnalysis link based on validated input and records domain events.
  async createSampleAnalysis(
    req: Request<{}, {}, CreateSampleAnalysisInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!; // Provided by middleware
    const useCase = new CreateSampleAnalysis(this.repository, eventStore);
    const sampleAnalysis = await useCase.execute(req.body);
    res.status(201).json({ result: sampleAnalysis });
  }

  // Fetches a single SampleAnalysis entry by its numeric identifier.
  async getSampleAnalysisById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const sampleAnalysis = await new GetSampleAnalysisById(
      this.repository
    ).execute(id);
    res.status(200).json({ result: sampleAnalysis });
  }

  // Updates an existing SampleAnalysis record with partial data.
  async updateSampleAnalysis(
    req: Request<{ id: string }, {}, UpdateSampleAnalysisInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateSampleAnalysis(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes a SampleAnalysis record and returns no content on success.
  async deleteSampleAnalysis(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteSampleAnalysis(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all SampleAnalysis records stored in the persistence layer.
  async listSampleAnalyses(_req: Request, res: Response) {
    const sampleAnalyses = await new ListSampleAnalyses(
      this.repository
    ).execute();
    res.status(200).json({ result: sampleAnalyses });
  }

  // Retrieves all domain events associated with a SampleAnalysis record.
  async getSampleAnalysisHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetSampleAnalysisHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
