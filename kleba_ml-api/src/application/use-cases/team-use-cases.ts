import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Team } from "../../domain/entities/entities";
import { TeamRepository } from "../../infrastructure/repositories/team-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateTeamInput,
  UpdateTeamInput,
} from "../../domain/zod-schemas/team-zod-schema";

// Use case: create a new Team entity and persist it using the BusinessObject abstraction.
// Automatically handles audit logging and domain event emission.
export class CreateTeam {
  constructor(
    private repository: TeamRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateTeamInput): Promise<Team> {
    const now = new Date();

    // Prepare the entity payload without ID; repository assigns the ID.
    const team: Omit<Team, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence, event emission, and audit logging.
    const bo = new BusinessObject<Team>(team, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Team entity by its primary identifier.
export class GetTeamById {
  constructor(private repository: TeamRepository) {}

  async execute(id: number): Promise<Team> {
    const team = await this.repository.findById(id);
    return team;
  }
}

// Use case: update an existing Team entity.
// Uses BusinessObject lifecycle operations to ensure consistency and domain event handling.
export class UpdateTeam {
  constructor(
    private repository: TeamRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateTeamInput): Promise<Team> {
    // Load current state of the entity.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Team, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event emission, and audit logging.
    const bo = new BusinessObject<Team>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "TeamUpdated");
  }
}

// Use case: delete a Team entity. Throws if deletion fails.
export class DeleteTeam {
  constructor(private repository: TeamRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete team with id ${id}`);
    }
  }
}

// Use case: retrieve all Team entities.
export class ListTeams {
  constructor(private repository: TeamRepository) {}

  async execute(): Promise<Team[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Team aggregate.
// Filters events by aggregateId and the "Team" event type prefix.
export class GetTeamHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Team>>(this.eventStore, id, "Team");
  }
}
