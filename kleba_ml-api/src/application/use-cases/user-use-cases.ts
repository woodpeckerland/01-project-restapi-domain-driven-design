import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { User } from "../../domain/entities/entities";
import { UserRepository } from "../../infrastructure/repositories/user-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserInput,
  UpdateUserInput,
} from "../../domain/zod-schemas/user-zod-schema";

// Use case: create a new User entity and persist it through the BusinessObject abstraction.
// Automatically triggers audit logging and domain event emission.
export class CreateUser {
  constructor(
    private repository: UserRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserInput): Promise<User> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID.
    const user: Omit<User, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence, event handling, and audit logging.
    const bo = new BusinessObject<User>(user, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a User entity by its primary identifier.
export class GetUserById {
  constructor(private repository: UserRepository) {}

  async execute(id: number): Promise<User> {
    const user = await this.repository.findById(id);
    return user;
  }
}

// Use case: update an existing User entity.
// Uses BusinessObject lifecycle operations to ensure consistency and domain event handling.
export class UpdateUser {
  constructor(
    private repository: UserRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateUserInput): Promise<User> {
    // Load the current User state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<User, "id">> = {
      ...data,
    };

    // BusinessObject coordinates update workflow, audit logging, and domain event emission.
    const bo = new BusinessObject<User>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserUpdated");
  }
}

// Use case: delete a User entity. Throws an error if deletion fails.
export class DeleteUser {
  constructor(private repository: UserRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user with id ${id}`);
    }
  }
}

// Use case: retrieve all User entities.
export class ListUsers {
  constructor(private repository: UserRepository) {}

  async execute(): Promise<User[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific User aggregate.
// Filters events by aggregateId and the "User" event type prefix.
export class GetUserHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<User>>(this.eventStore, id, "User");
  }
}
