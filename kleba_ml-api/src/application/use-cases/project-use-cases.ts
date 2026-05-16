import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Project } from "../../domain/entities/entities";
import { ProjectRepository } from "../../infrastructure/repositories/project-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateProjectInput,
  UpdateProjectInput,
} from "../../domain/zod-schemas/project-zod-schema";

// Use case: create a new Project entity and persist it through the BusinessObject abstraction.
// Automatically triggers audit logging and domain event emission.
export class CreateProject {
  constructor(
    private repository: ProjectRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateProjectInput): Promise<Project> {
    const now = new Date();

    // Prepare the entity payload without ID; repository assigns the ID during persistence.
    const project: Omit<Project, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence, event handling, and audit logging.
    const bo = new BusinessObject<Project>(project, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Project entity by its primary identifier.
export class GetProjectById {
  constructor(private repository: ProjectRepository) {}

  async execute(id: number): Promise<Project> {
    const project = await this.repository.findById(id);
    return project;
  }
}

// Use case: update an existing Project entity.
// Uses BusinessObject lifecycle operations to ensure consistency and domain event emission.
export class UpdateProject {
  constructor(
    private repository: ProjectRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateProjectInput): Promise<Project> {
    // Load the current state of the entity before applying updates.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Project, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject for update workflow and audit logging.
    const bo = new BusinessObject<Project>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "ProjectUpdated");
  }
}

// Use case: delete a Project entity. Throws if the deletion fails.
export class DeleteProject {
  constructor(private repository: ProjectRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete project with id ${id}`);
    }
  }
}

// Use case: retrieve all Project entities.
export class ListProjects {
  constructor(private repository: ProjectRepository) {}

  async execute(): Promise<Project[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events associated with a specific Project aggregate.
// Filters events by aggregateId and the "Project" type prefix.
export class GetProjectHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Project>>(
      this.eventStore,
      id,
      "Project"
    );
  }
}
