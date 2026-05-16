import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserRole } from "../../domain/value-objects/value-objects";
import { UserRoleRepository } from "../../infrastructure/repositories/user-role-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserRoleInput,
  UpdateUserRoleInput,
} from "../../domain/zod-schemas/user-role-zod-schema";

// Use case: create a new UserRole value object and persist it via the BusinessObject abstraction.
// Automatically triggers audit logging and domain event emission.
export class CreateUserRole {
  constructor(
    private repository: UserRoleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserRoleInput): Promise<UserRole> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID.
    const userRole: Omit<UserRole, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject manages persistence, audit logging, and domain event handling.
    const bo = new BusinessObject<UserRole>(userRole, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserRole entity by its primary identifier.
export class GetUserRoleById {
  constructor(private repository: UserRoleRepository) {}

  async execute(id: number): Promise<UserRole> {
    const userRole = await this.repository.findById(id);
    return userRole;
  }
}

// Use case: update an existing UserRole entity.
// Uses BusinessObject lifecycle operations to ensure consistency and event emission.
export class UpdateUserRole {
  constructor(
    private repository: UserRoleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateUserRoleInput): Promise<UserRole> {
    // Retrieve current state of the entity before applying modifications.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserRole, "id">> = {
      ...data,
    };

    // BusinessObject encapsulates update workflow, audit logging, and event triggering.
    const bo = new BusinessObject<UserRole>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserRoleUpdated");
  }
}

// Use case: delete a UserRole entry. Throws if the deletion was unsuccessful.
export class DeleteUserRole {
  constructor(private repository: UserRoleRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user role with id ${id}`);
    }
  }
}

// Use case: retrieve all UserRole entities.
export class ListUserRoles {
  constructor(private repository: UserRoleRepository) {}

  async execute(): Promise<UserRole[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserRole aggregate.
// Filters by aggregateId and the "UserRole" event type prefix.
export class GetUserRoleHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserRole>>(
      this.eventStore,
      id,
      "UserRole"
    );
  }
}
