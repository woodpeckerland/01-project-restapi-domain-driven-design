import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Segmentation } from "../../domain/entities/entities";
import { SegmentationRepository } from "../../infrastructure/repositories/segmentation-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateSegmentationInput,
  UpdateSegmentationInput,
} from "../../domain/zod-schemas/segmentation-zod-schema";

// Use case: create a new Segmentation entity and persist it using the BusinessObject abstraction.
// Handles audit logging and domain event emission automatically.
export class CreateSegmentation {
  constructor(
    private repository: SegmentationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateSegmentationInput): Promise<Segmentation> {
    const now = new Date();

    // Prepare the entity payload without ID; repository assigns the ID on save.
    const segmentation: Omit<Segmentation, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject manages persistence, domain events, and audit logging.
    const bo = new BusinessObject<Segmentation>(segmentation, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Segmentation entity by its primary identifier.
export class GetSegmentationById {
  constructor(private repository: SegmentationRepository) {}

  async execute(id: number): Promise<Segmentation> {
    const segmentation = await this.repository.findById(id);
    return segmentation;
  }
}

// Use case: update an existing Segmentation entity.
// Ensures consistency and event emission through BusinessObject lifecycle methods.
export class UpdateSegmentation {
  constructor(
    private repository: SegmentationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateSegmentationInput
  ): Promise<Segmentation> {
    // Load the current state of the entity.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Segmentation, "id">> = {
      ...data,
    };

    // Wrap entity in BusinessObject to coordinate update processing and audit logging.
    const bo = new BusinessObject<Segmentation>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "SegmentationUpdated");
  }
}

// Use case: delete a Segmentation entity. Throws if deletion fails.
export class DeleteSegmentation {
  constructor(private repository: SegmentationRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete segmentation with id ${id}`);
    }
  }
}

// Use case: retrieve all Segmentation entities.
export class ListSegmentations {
  constructor(private repository: SegmentationRepository) {}

  async execute(): Promise<Segmentation[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Segmentation aggregate.
// Filters by aggregateId and the "Segmentation" event type prefix.
export class GetSegmentationHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Segmentation>>(
      this.eventStore,
      id,
      "Segmentation"
    );
  }
}
