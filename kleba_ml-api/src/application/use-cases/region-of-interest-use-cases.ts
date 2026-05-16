import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { RegionOfInterest } from "../../domain/entities/entities";
import { RegionOfInterestRepository } from "../../infrastructure/repositories/region-of-interest-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateRegionOfInterestInput,
  UpdateRegionOfInterestInput,
} from "../../domain/zod-schemas/region-of-interest-zod-schema";

// Use case: create a new RegionOfInterest entity and persist it through the BusinessObject abstraction.
// Automatically handles audit logging and emits domain events.
export class CreateRegionOfInterest {
  constructor(
    private repository: RegionOfInterestRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateRegionOfInterestInput): Promise<RegionOfInterest> {
    const now = new Date();

    // Prepare the entity payload without ID; repository assigns the ID.
    const regionOfInterest: Omit<RegionOfInterest, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence logic, event handling, and audit logging.
    const bo = new BusinessObject<RegionOfInterest>(regionOfInterest, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a RegionOfInterest entity by its primary identifier.
export class GetRegionOfInterestById {
  constructor(private repository: RegionOfInterestRepository) {}

  async execute(id: number): Promise<RegionOfInterest> {
    const regionOfInterest = await this.repository.findById(id);
    return regionOfInterest;
  }
}

// Use case: update an existing RegionOfInterest entity.
// Uses BusinessObject lifecycle methods for consistency and domain event emission.
export class UpdateRegionOfInterest {
  constructor(
    private repository: RegionOfInterestRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateRegionOfInterestInput
  ): Promise<RegionOfInterest> {
    // Load existing entity state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<RegionOfInterest, "id">> = {
      ...data,
    };

    // Wrap entity in BusinessObject to manage update logic and audit logging.
    const bo = new BusinessObject<RegionOfInterest>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "RegionOfInterestUpdated");
  }
}

// Use case: delete a RegionOfInterest entity. Throws if the deletion fails.
export class DeleteRegionOfInterest {
  constructor(private repository: RegionOfInterestRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete region of interest with id ${id}`);
    }
  }
}

// Use case: retrieve all RegionOfInterest entities.
export class ListRegionsOfInterest {
  constructor(private repository: RegionOfInterestRepository) {}

  async execute(): Promise<RegionOfInterest[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific RegionOfInterest aggregate.
// Filters events by aggregateId and the "RegionOfInterest" type prefix.
export class GetRegionOfInterestHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<RegionOfInterest>>(
      this.eventStore,
      id,
      "RegionOfInterest"
    );
  }
}
