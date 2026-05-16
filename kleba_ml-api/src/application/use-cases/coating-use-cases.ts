import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Coating } from "../../domain/entities/entities";
import { CoatingRepository } from "../../infrastructure/repositories/coating-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateCoatingInput,
  UpdateCoatingInput,
} from "../../domain/zod-schemas/coating-zod-schema";

// Use case: create a new Coating entity and persist it through the BusinessObject abstraction.
// Automatically emits domain events and audit logs.
export class CreateCoating {
  constructor(
    private repository: CoatingRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateCoatingInput): Promise<Coating> {
    const now = new Date();

    // Prepare entity payload without ID; repository will assign the ID.
    const coating: Omit<Coating, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject manages persistence, audit logging, and event handling.
    const bo = new BusinessObject<Coating>(coating, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a single Coating entity by its primary identifier.
export class GetCoatingById {
  constructor(private repository: CoatingRepository) {}

  async execute(id: number): Promise<Coating> {
    const coating = await this.repository.findById(id);
    return coating;
  }
}

// Use case: update an existing Coating entity using BusinessObject lifecycle operations.
// Emits a "CoatingUpdated" event and performs audit logging.
export class UpdateCoating {
  constructor(
    private repository: CoatingRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateCoatingInput): Promise<Coating> {
    // Fetch existing entity state before applying changes.
    const existing = await this.repository.findById(id);

    // Only update fields provided in the input.
    const updatedData: Partial<Omit<Coating, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject to handle persistence and events.
    const bo = new BusinessObject<Coating>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "CoatingUpdated");
  }
}

// Use case: delete a Coating entity from persistence. Throws on failure.
export class DeleteCoating {
  constructor(private repository: CoatingRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete coating with id ${id}`);
    }
  }
}

// Use case: retrieve all Coating entities.
export class ListCoatings {
  constructor(private repository: CoatingRepository) {}

  async execute(): Promise<Coating[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events associated with a specific Coating aggregate.
// Filters events by aggregateId and the "Coating" type prefix.
export class GetCoatingHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Coating>>(
      this.eventStore,
      id,
      "Coating"
    );
  }
}
