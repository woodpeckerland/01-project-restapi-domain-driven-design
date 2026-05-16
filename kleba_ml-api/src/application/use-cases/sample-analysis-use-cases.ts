import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { SampleAnalysis } from "../../domain/value-objects/value-objects";
import { SampleAnalysisRepository } from "../../infrastructure/repositories/sample-analysis-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateSampleAnalysisInput,
  UpdateSampleAnalysisInput,
} from "../../domain/zod-schemas/sample-analysis-zod-schema";

// Use case: create a new SampleAnalysis value object and persist it through the BusinessObject layer.
// Persistence and audit logging are handled transparently by the BusinessObject.
export class CreateSampleAnalysis {
  constructor(
    private repository: SampleAnalysisRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateSampleAnalysisInput): Promise<SampleAnalysis> {
    const now = new Date();

    // Prepare entity payload without ID; repository assigns the ID.
    const sampleAnalysis: Omit<SampleAnalysis, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, event emission, and audit logging.
    const bo = new BusinessObject<SampleAnalysis>(sampleAnalysis, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a SampleAnalysis value object by its primary identifier.
export class GetSampleAnalysisById {
  constructor(private repository: SampleAnalysisRepository) {}

  async execute(id: number): Promise<SampleAnalysis> {
    const sampleAnalysis = await this.repository.findById(id);
    return sampleAnalysis;
  }
}

// Use case: update an existing SampleAnalysis entity.
// Uses BusinessObject lifecycle operations for consistency and domain event handling.
export class UpdateSampleAnalysis {
  constructor(
    private repository: SampleAnalysisRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateSampleAnalysisInput
  ): Promise<SampleAnalysis> {
    // Load current entity state before applying modifications.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<SampleAnalysis, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event emission, and audit logging.
    const bo = new BusinessObject<SampleAnalysis>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    // NOTE: "ImageUpdated" appears to be a copy/paste error.
    // Expected event name would be: "SampleAnalysisUpdated".
    return await bo.update(updatedData, "ImageUpdated");
  }
}

// Use case: delete a SampleAnalysis entry. Throws if deletion fails.
export class DeleteSampleAnalysis {
  constructor(private repository: SampleAnalysisRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete sample analysis with id ${id}`);
    }
  }
}

// Use case: retrieve all SampleAnalysis value objects.
export class ListSampleAnalyses {
  constructor(private repository: SampleAnalysisRepository) {}

  async execute(): Promise<SampleAnalysis[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific SampleAnalysis aggregate.
// Filters by aggregateId and the "SampleAnalysis" type prefix.
export class GetSampleAnalysisHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<SampleAnalysis>>(
      this.eventStore,
      id,
      "SampleAnalysis"
    );
  }
}
