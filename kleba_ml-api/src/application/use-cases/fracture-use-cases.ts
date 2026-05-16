import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Fracture } from "../../domain/entities/entities";
import { FractureRepository } from "../../infrastructure/repositories/fracture-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateFractureInput,
  UpdateFractureInput,
} from "../../domain/zod-schemas/fracture-zod-schema";

// Use case: create a new Fracture entity and persist it through the BusinessObject.
// Automatically handles audit logging and domain event emission.
export class CreateFracture {
  constructor(
    private repository: FractureRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateFractureInput): Promise<Fracture> {
    const now = new Date();

    // Prepare entity payload without ID; repository will assign the ID.
    const fracture: Omit<Fracture, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject abstracts persistence and event handling.
    const bo = new BusinessObject<Fracture>(fracture, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Fracture entity by its primary identifier.
export class GetFractureById {
  constructor(private repository: FractureRepository) {}

  async execute(id: number): Promise<Fracture> {
    const fracture = await this.repository.findById(id);
    return fracture;
  }
}

// Use case: update an existing Fracture entity.
// BusinessObject ensures consistency, audit logging, and event emission.
export class UpdateFracture {
  constructor(
    private repository: FractureRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateFractureInput): Promise<Fracture> {
    // Load current state before applying updates.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Fracture, "id">> = {
      ...data,
    };

    // Wrap entity in BusinessObject to manage update lifecycle.
    const bo = new BusinessObject<Fracture>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "FractureUpdated");
  }
}

// Use case: delete a Fracture entity. Throws if operation fails.
export class DeleteFracture {
  constructor(private repository: FractureRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete fracture with id ${id}`);
    }
  }
}

// Use case: list all Fracture entities.
export class ListFractures {
  constructor(private repository: FractureRepository) {}

  async execute(): Promise<Fracture[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Fracture aggregate.
// Uses a type-prefix filter to fetch only events relevant to this aggregate.
export class GetFractureHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Fracture>>(
      this.eventStore,
      id,
      "Fracture"
    );
  }
}
