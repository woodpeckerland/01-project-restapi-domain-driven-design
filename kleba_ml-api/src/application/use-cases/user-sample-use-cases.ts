import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserSample } from "../../domain/value-objects/value-objects";
import { UserSampleRepository } from "../../infrastructure/repositories/user-sample-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserSampleInput,
  UpdateUserSampleInput,
} from "../../domain/zod-schemas/user-sample-zod-schema";

// Use case: create a new UserSample value object and persist it through the BusinessObject abstraction.
// Automatically handles audit logging and emits domain events.
export class CreateUserSample {
  constructor(
    private repository: UserSampleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserSampleInput): Promise<UserSample> {
    const now = new Date();

    // Construct the entity payload without ID; repository assigns the ID on save.
    const userSample: Omit<UserSample, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, audit logging, and event emission.
    const bo = new BusinessObject<UserSample>(userSample, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserSample entity by its primary identifier.
export class GetUserSampleById {
  constructor(private repository: UserSampleRepository) {}

  async execute(id: number): Promise<UserSample> {
    const userSample = await this.repository.findById(id);
    return userSample;
  }
}

// Use case: update an existing UserSample entity.
// Uses BusinessObject lifecycle operations to ensure consistency and emit domain events.
export class UpdateUserSample {
  constructor(
    private repository: UserSampleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateUserSampleInput): Promise<UserSample> {
    // Load the current entity state before applying changes.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserSample, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event handling, and audit logging.
    const bo = new BusinessObject<UserSample>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserSampleUpdated");
  }
}

// Use case: delete a UserSample entity. Throws if deletion fails.
export class DeleteUserSample {
  constructor(private repository: UserSampleRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user sample with id ${id}`);
    }
  }
}

// Use case: retrieve all UserSample entities.
export class ListUserSamples {
  constructor(private repository: UserSampleRepository) {}

  async execute(): Promise<UserSample[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserSample aggregate.
// Filters events by aggregateId and the "UserSample" event type prefix.
export class GetUserSampleHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserSample>>(
      this.eventStore,
      id,
      "UserSample"
    );
  }
}
