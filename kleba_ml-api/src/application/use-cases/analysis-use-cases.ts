import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Analysis } from "../../domain/entities/entities";
import { AnalysisRepository } from "../../infrastructure/repositories/analysis-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateAnalysisInput,
  UpdateAnalysisInput,
} from "../../domain/zod-schemas/analysis-zod-schema";

// Use case: create a new Analysis entity and persist it through the BusinessObject abstraction.
// Automatically emits domain events and audit logs via the configured Atlas infrastructure.
export class CreateAnalysis {
  constructor(
    private repository: AnalysisRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateAnalysisInput): Promise<Analysis> {
    const now = new Date();

    // Prepare entity payload without ID; ID is assigned by the repository on save.
    const analysis: Omit<Analysis, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // Wrap the entity in a BusinessObject to handle persistence and event emission.
    const bo = new BusinessObject<Analysis>(analysis, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: fetch a single Analysis entity by its primary identifier.
export class GetAnalysisById {
  constructor(private repository: AnalysisRepository) {}

  async execute(id: number): Promise<Analysis> {
    const analysis = await this.repository.findById(id);
    return analysis;
  }
}

// Use case: update an existing Analysis entity using BusinessObject lifecycle operations.
// Emits an "AnalysisUpdated" domain event and audit log.
export class UpdateAnalysis {
  constructor(
    private repository: AnalysisRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateAnalysisInput): Promise<Analysis> {
    // Load current state before applying modifications.
    const existing = await this.repository.findById(id);

    // Only update fields provided in the input.
    const updatedData: Partial<Omit<Analysis, "id">> = {
      ...data,
    };

    // BusinessObject ensures consistency, persistence, and event handling.
    const bo = new BusinessObject<Analysis>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "AnalysisUpdated");
  }
}

// Use case: remove an Analysis entity from persistence.
// Repository returns a boolean indicating whether the delete operation succeeded.
export class DeleteAnalysis {
  constructor(private repository: AnalysisRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete analysis with id ${id}`);
    }
  }
}

// Use case: retrieve all Analysis entities.
export class ListAnalyses {
  constructor(private repository: AnalysisRepository) {}

  async execute(): Promise<Analysis[]> {
    return this.repository.findAll();
  }
}

// Use case: fetch historical domain events for a specific Analysis aggregate.
// Filters event store entries by aggregateId and "Analysis" type prefix.
export class GetAnalysisHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Analysis>>(
      this.eventStore,
      id,
      "Analysis"
    );
  }
}
