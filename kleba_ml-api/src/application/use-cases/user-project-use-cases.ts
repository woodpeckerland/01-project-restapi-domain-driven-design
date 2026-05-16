import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserProject } from "../../domain/value-objects/value-objects";
import { UserProjectRepository } from "../../infrastructure/repositories/user-project-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserProjectInput,
  UpdateUserProjectInput,
} from "../../domain/zod-schemas/user-project-zod-schema";

// Use case: create a new UserProject value object and persist it via the BusinessObject abstraction.
// Automatically handles audit logging and domain event emission.
export class CreateUserProject {
  constructor(
    private repository: UserProjectRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserProjectInput): Promise<UserProject> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID on save.
    const userProject: Omit<UserProject, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, audit logging, and event emission.
    const bo = new BusinessObject<UserProject>(userProject, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserProject entity by its primary identifier.
export class GetUserProjectById {
  constructor(private repository: UserProjectRepository) {}

  async execute(id: number): Promise<UserProject> {
    const userProject = await this.repository.findById(id);
    return userProject;
  }
}

// Use case: update an existing UserProject entity.
// Uses BusinessObject lifecycle operations to ensure consistency and domain event handling.
export class UpdateUserProject {
  constructor(
    private repository: UserProjectRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateUserProjectInput
  ): Promise<UserProject> {
    // Load current entity state before applying updates.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserProject, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event emission, and audit logging.
    const bo = new BusinessObject<UserProject>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserProjectUpdated");
  }
}

// Use case: delete a UserProject entity. Throws if deletion fails.
export class DeleteUserProject {
  constructor(private repository: UserProjectRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user project with id ${id}`);
    }
  }
}

// Use case: retrieve all UserProject entities.
export class ListUserProjects {
  constructor(private repository: UserProjectRepository) {}

  async execute(): Promise<UserProject[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserProject aggregate.
// Filters event store entries by aggregateId and the "UserProject" event type prefix.
export class GetUserProjectHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserProject>>(
      this.eventStore,
      id,
      "UserProject"
    );
  }
}
