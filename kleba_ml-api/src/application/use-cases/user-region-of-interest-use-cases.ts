import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserRegionOfInterest } from "../../domain/value-objects/value-objects";
import { UserRegionOfInterestRepository } from "../../infrastructure/repositories/user-region-of-interest-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserRegionOfInterestInput,
  UpdateUserRegionOfInterestInput,
} from "../../domain/zod-schemas/user-region-of-interest-schema";

// Use case: create a new UserRegionOfInterest value object and persist it using the BusinessObject abstraction.
// Automatically handles audit logging and emits domain events.
export class CreateUserRegionOfInterest {
  constructor(
    private repository: UserRegionOfInterestRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    data: CreateUserRegionOfInterestInput
  ): Promise<UserRegionOfInterest> {
    const now = new Date();

    // Construct the entity payload without ID; repository assigns the ID on save.
    const userRegionOfInterest: Omit<UserRegionOfInterest, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence, domain event handling, and audit logging.
    const bo = new BusinessObject<UserRegionOfInterest>(userRegionOfInterest, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserRegionOfInterest by its primary identifier.
export class GetUserRegionOfInterestById {
  constructor(private repository: UserRegionOfInterestRepository) {}

  async execute(id: number): Promise<UserRegionOfInterest> {
    const userRegionOfInterest = await this.repository.findById(id);
    return userRegionOfInterest;
  }
}

// Use case: update an existing UserRegionOfInterest value object.
// Uses BusinessObject lifecycle operations to ensure consistency and domain event emission.
export class UpdateUserRegionOfInterest {
  constructor(
    private repository: UserRegionOfInterestRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateUserRegionOfInterestInput
  ): Promise<UserRegionOfInterest> {
    // Load the current state of the entity before applying changes.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserRegionOfInterest, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event emission, and audit logging.
    const bo = new BusinessObject<UserRegionOfInterest>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserRegionOfInterestUpdated");
  }
}

// Use case: delete a UserRegionOfInterest entry. Throws if deletion fails.
export class DeleteUserRegionOfInterest {
  constructor(private repository: UserRegionOfInterestRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user region of interest with id ${id}`);
    }
  }
}

// Use case: retrieve all UserRegionOfInterest value objects.
export class ListUserRegionsOfInterest {
  constructor(private repository: UserRegionOfInterestRepository) {}

  async execute(): Promise<UserRegionOfInterest[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserRegionOfInterest aggregate.
// Filters events by aggregateId and the "UserRegionOfInterest" type prefix.
export class GetUserRegionOfInterestHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserRegionOfInterest>>(
      this.eventStore,
      id,
      "UserRegionOfInterest"
    );
  }
}
