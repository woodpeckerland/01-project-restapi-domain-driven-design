import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserSegmentation } from "../../domain/value-objects/value-objects";
import { UserSegmentationRepository } from "../../infrastructure/repositories/user-segmentation-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserSegmentationInput,
  UpdateUserSegmentationInput,
} from "../../domain/zod-schemas/user-segmentation-zod-schema";

// Use case: create a new UserSegmentation value object and persist it via the BusinessObject abstraction.
// Automatically handles audit logging and domain event emission.
export class CreateUserSegmentation {
  constructor(
    private repository: UserSegmentationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserSegmentationInput): Promise<UserSegmentation> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID.
    const userSegmentation: Omit<UserSegmentation, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, audit logging, and event handling.
    const bo = new BusinessObject<UserSegmentation>(userSegmentation, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserSegmentation entity by its primary identifier.
export class GetUserSegmentationById {
  constructor(private repository: UserSegmentationRepository) {}

  async execute(id: number): Promise<UserSegmentation> {
    const userSegmentation = await this.repository.findById(id);
    return userSegmentation;
  }
}

// Use case: update an existing UserSegmentation entity.
// Uses BusinessObject lifecycle methods to ensure consistency and event emission.
export class UpdateUserSegmentation {
  constructor(
    private repository: UserSegmentationRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateUserSegmentationInput
  ): Promise<UserSegmentation> {
    // Load the current entity state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserSegmentation, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, audit logging, and event handling.
    const bo = new BusinessObject<UserSegmentation>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserSegmentationUpdated");
  }
}

// Use case: delete a UserSegmentation entity. Throws if deletion fails.
export class DeleteUserSegmentation {
  constructor(private repository: UserSegmentationRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user segmentation with id ${id}`);
    }
  }
}

// Use case: retrieve all UserSegmentation entities.
export class ListUserSegmentations {
  constructor(private repository: UserSegmentationRepository) {}

  async execute(): Promise<UserSegmentation[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserSegmentation aggregate.
// Filters events by aggregateId and the "UserSegmentation" event type prefix.
export class GetUserSegmentationHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserSegmentation>>(
      this.eventStore,
      id,
      "UserSegmentation"
    );
  }
}
