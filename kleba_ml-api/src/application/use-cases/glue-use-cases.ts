import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Glue } from "../../domain/entities/entities";
import { GlueRepository } from "../../infrastructure/repositories/glue-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateGlueInput,
  UpdateGlueInput,
} from "../../domain/zod-schemas/glue-zod-schema";

// Use case: create a new Glue entity and persist it using the BusinessObject abstraction.
// Automatically triggers audit logging and domain event emission.
export class CreateGlue {
  constructor(
    private repository: GlueRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateGlueInput): Promise<Glue> {
    const now = new Date();

    // Prepare entity payload without ID; repository assigns the ID.
    const glue: Omit<Glue, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject handles persistence, event emission, and consistency checks.
    const bo = new BusinessObject<Glue>(glue, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Glue entity by its primary identifier.
export class GetGlueById {
  constructor(private repository: GlueRepository) {}

  async execute(id: number): Promise<Glue> {
    const glue = await this.repository.findById(id);
    return glue;
  }
}

// Use case: update an existing Glue entity.
// BusinessObject lifecycle ensures audit logging and proper domain event handling.
export class UpdateGlue {
  constructor(
    private repository: GlueRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateGlueInput): Promise<Glue> {
    // Load current entity state before applying updates.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Glue, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject to manage update workflow.
    const bo = new BusinessObject<Glue>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "GlueUpdated");
  }
}

// Use case: delete a Glue entity. Throws an error if deletion fails.
export class DeleteGlue {
  constructor(private repository: GlueRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete glue with id ${id}`);
    }
  }
}

// Use case: retrieve all Glue entities.
export class ListGlues {
  constructor(private repository: GlueRepository) {}

  async execute(): Promise<Glue[]> {
    return this.repository.findAll();
  }
}

// Use case: fetch historical domain events for a specific Glue aggregate.
// EventStore entries are filtered by aggregateId and the "Glue" type prefix.
export class GetGlueHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Glue>>(this.eventStore, id, "Glue");
  }
}
