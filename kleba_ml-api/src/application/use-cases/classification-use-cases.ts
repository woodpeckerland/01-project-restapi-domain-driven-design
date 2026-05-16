import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Classification } from "../../domain/entities/entities";
import { ClassificationRepository } from "../../infrastructure/repositories/classification-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateClassificationInput,
  UpdateClassificationInput,
} from "../../domain/zod-schemas/classification-zod-schema";

// Use case: create a new Classification entity and persist it using the BusinessObject abstraction.
// Automatically handles audit logging and domain event emission.
export class CreateClassification {
  constructor(
    private repository: ClassificationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateClassificationInput): Promise<Classification> {
    const now = new Date();

    // Prepare entity payload without ID; ID is assigned by the repository.
    const classification: Omit<Classification, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject manages persistence consistency and emits domain events.
    const bo = new BusinessObject<Classification>(classification, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Classification by its primary identifier.
export class GetClassificationById {
  constructor(private repository: ClassificationRepository) {}

  async execute(id: number): Promise<Classification> {
    const classification = await this.repository.findById(id);
    return classification;
  }
}

// Use case: update an existing Classification entity.
// Uses BusinessObject lifecycle handling for persistence and event emission.
export class UpdateClassification {
  constructor(
    private repository: ClassificationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateClassificationInput
  ): Promise<Classification> {
    // Load current entity state before applying changes.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Classification, "id">> = {
      ...data,
    };

    // Wrap entity in BusinessObject to ensure consistency and logging.
    const bo = new BusinessObject<Classification>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    // NOTE: You currently emit "AnalysisUpdated" — likely a copy/paste error.
    return await bo.update(updatedData, "AnalysisUpdated");
    // Expected event name would be: "ClassificationUpdated"
  }
}

// Use case: delete a Classification entity. Throws on failure.
export class DeleteClassification {
  constructor(private repository: ClassificationRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete classification with id ${id}`);
    }
  }
}

// Use case: return all Classification entities.
export class ListClassifications {
  constructor(private repository: ClassificationRepository) {}

  async execute(): Promise<Classification[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Classification aggregate.
// Filters by aggregateId and "Classification" type prefix.
export class GetClassificationHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Classification>>(
      this.eventStore,
      id,
      "Classification"
    );
  }
}
