import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Lamination } from "../../domain/entities/entities";
import { LaminationRepository } from "../../infrastructure/repositories/lamination-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateLaminationInput,
  UpdateLaminationInput,
} from "../../domain/zod-schemas/lamination-zod-schema";

// Use case: create a new Lamination entity and persist it via the BusinessObject abstraction.
// Handles audit logging and domain event emission automatically.
export class CreateLamination {
  constructor(
    private repository: LaminationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateLaminationInput): Promise<Lamination> {
    const now = new Date();

    // Prepare entity payload without ID; repository assigns the ID on save.
    const lamination: Omit<Lamination, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject orchestrates persistence, consistency checks, and event handling.
    const bo = new BusinessObject<Lamination>(lamination, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Lamination entity by its primary identifier.
export class GetLaminationById {
  constructor(private repository: LaminationRepository) {}

  async execute(id: number): Promise<Lamination> {
    const lamination = await this.repository.findById(id);
    return lamination;
  }
}

// Use case: update an existing Lamination entity.
// Uses BusinessObject lifecycle operations for persistence and domain events.
export class UpdateLamination {
  constructor(
    private repository: LaminationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateLaminationInput): Promise<Lamination> {
    // Load the current entity state before applying changes.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Lamination, "id">> = {
      ...data,
    };

    // Wrap entity in BusinessObject to manage update workflow and audit logging.
    const bo = new BusinessObject<Lamination>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "LaminationUpdated");
  }
}

// Use case: delete a Lamination entity. Throws if deletion was not successful.
export class DeleteLamination {
  constructor(private repository: LaminationRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete lamination with id ${id}`);
    }
  }
}

// Use case: retrieve all Lamination entities.
export class ListLaminations {
  constructor(private repository: LaminationRepository) {}

  async execute(): Promise<Lamination[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events associated with a specific Lamination aggregate.
// Filters events by aggregateId and by the "Lamination" type prefix.
export class GetLaminationHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Lamination>>(
      this.eventStore,
      id,
      "Lamination"
    );
  }
}
