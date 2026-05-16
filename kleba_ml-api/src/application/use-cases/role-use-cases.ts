import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Role } from "../../domain/entities/entities";
import { RoleRepository } from "../../infrastructure/repositories/role-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateRoleInput,
  UpdateRoleInput,
} from "../../domain/zod-schemas/role-zod-schema";

// Use case: create a new Role entity and persist it through the BusinessObject abstraction.
// Automatically triggers audit logging and domain event emission.
export class CreateRole {
  constructor(
    private repository: RoleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateRoleInput): Promise<Role> {
    const now = new Date();

    // Prepare entity payload without ID; repository assigns the ID upon persistence.
    const role: Omit<Role, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence logic, domain event handling, and audit logging.
    const bo = new BusinessObject<Role>(role, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Role entity by its primary identifier.
export class GetRoleById {
  constructor(private repository: RoleRepository) {}

  async execute(id: number): Promise<Role> {
    const role = await this.repository.findById(id);
    return role;
  }
}

// Use case: update an existing Role entity.
// Uses BusinessObject lifecycle operations to ensure consistency and trigger domain events.
export class UpdateRole {
  constructor(
    private repository: RoleRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateRoleInput): Promise<Role> {
    // Load the current state of the entity before applying changes.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Role, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject for update handling and audit logging.
    const bo = new BusinessObject<Role>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "RoleUpdated");
  }
}

// Use case: delete a Role entity. Throws if the deletion fails.
export class DeleteRole {
  constructor(private repository: RoleRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete role with id ${id}`);
    }
  }
}

// Use case: retrieve all Role entities.
export class ListRoles {
  constructor(private repository: RoleRepository) {}

  async execute(): Promise<Role[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Role aggregate.
// Filters events by aggregateId and the "Role" event type prefix.
export class GetRoleHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Role>>(this.eventStore, id, "Role");
  }
}
