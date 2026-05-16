import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Sample } from "../../domain/entities/entities";
import { SampleRepository } from "../../infrastructure/repositories/sample-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateSampleInput,
  UpdateSampleInput,
} from "../../domain/zod-schemas/sample-zod-schema";

// Use case: create a new Sample entity and persist it using the BusinessObject abstraction.
// Handles audit logging and domain event emission automatically.
export class CreateSample {
  constructor(
    private repository: SampleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateSampleInput): Promise<Sample> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID on save.
    const sample: Omit<Sample, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject manages persistence lifecycle, event handling, and audit logs.
    const bo = new BusinessObject<Sample>(sample, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Sample entity by its primary identifier.
export class GetSampleById {
  constructor(private repository: SampleRepository) {}

  async execute(id: number): Promise<Sample> {
    const sample = await this.repository.findById(id);
    return sample;
  }
}

// Use case: update an existing Sample entity.
// BusinessObject ensures consistent persistence and domain event emission.
export class UpdateSample {
  constructor(
    private repository: SampleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateSampleInput): Promise<Sample> {
    // Load existing entity state before applying modifications.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Sample, "id">> = {
      ...data,
    };

    // Wrap entity in BusinessObject to coordinate update lifecycle and audit logging.
    const bo = new BusinessObject<Sample>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "SampleUpdated");
  }
}

// Use case: delete a Sample entity. Throws if deletion fails.
export class DeleteSample {
  constructor(private repository: SampleRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete sample with id ${id}`);
    }
  }
}

// Use case: retrieve all Sample entities.
export class ListSamples {
  constructor(private repository: SampleRepository) {}

  async execute(): Promise<Sample[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Sample aggregate.
// Filters event store entries by aggregateId and the "Sample" event type prefix.
export class GetSampleHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Sample>>(
      this.eventStore,
      id,
      "Sample"
    );
  }
}
