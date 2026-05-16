import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserAnalysis } from "../../domain/value-objects/value-objects";
import { UserAnalysisRepository } from "../../infrastructure/repositories/user-analysis-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserAnalysisInput,
  UpdateUserAnalysisInput,
} from "../../domain/zod-schemas/user-analysis-zod-schema";

// Use case: create a new UserAnalysis value object and persist it using the BusinessObject abstraction.
// Handles audit logging and domain event emission automatically.
export class CreateUserAnalysis {
  constructor(
    private repository: UserAnalysisRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserAnalysisInput): Promise<UserAnalysis> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID.
    const userAnalysis: Omit<UserAnalysis, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, audit logging, and event emission.
    const bo = new BusinessObject<UserAnalysis>(userAnalysis, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserAnalysis entity by its primary identifier.
export class GetUserAnalysisById {
  constructor(private repository: UserAnalysisRepository) {}

  async execute(id: number): Promise<UserAnalysis> {
    const userAnalysis = await this.repository.findById(id);
    return userAnalysis;
  }
}

// Use case: update an existing UserAnalysis entity.
// BusinessObject ensures consistent persistence and domain event handling.
export class UpdateUserAnalysis {
  constructor(
    private repository: UserAnalysisRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(
    id: number,
    data: UpdateUserAnalysisInput
  ): Promise<UserAnalysis> {
    // Load current entity state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserAnalysis, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event emission, and audit logging.
    const bo = new BusinessObject<UserAnalysis>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserAnalysisUpdated");
  }
}

// Use case: delete a UserAnalysis entity. Throws if the deletion fails.
export class DeleteUserAnalysis {
  constructor(private repository: UserAnalysisRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user analysis with id ${id}`);
    }
  }
}

// Use case: retrieve all UserAnalysis entities.
export class ListUserAnalyses {
  constructor(private repository: UserAnalysisRepository) {}

  async execute(): Promise<UserAnalysis[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserAnalysis aggregate.
// Filters events by aggregateId and the "UserAnalysis" event type prefix.
export class GetUserAnalysisHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserAnalysis>>(
      this.eventStore,
      id,
      "UserAnalysis"
    );
  }
}
