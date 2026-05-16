import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { UserNote } from "../../domain/value-objects/value-objects";
import { UserNoteRepository } from "../../infrastructure/repositories/user-note-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateUserNoteInput,
  UpdateUserNoteInput,
} from "../../domain/zod-schemas/user-note-zod-schema";

// Use case: create a new UserNote value object and persist it via the BusinessObject abstraction.
// Automatically triggers audit logging and emits domain events.
export class CreateUserNote {
  constructor(
    private repository: UserNoteRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateUserNoteInput): Promise<UserNote> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID on save.
    const userNote: Omit<UserNote, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, event emission, and audit logging.
    const bo = new BusinessObject<UserNote>(userNote, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a UserNote entity by its primary identifier.
export class GetUserNoteById {
  constructor(private repository: UserNoteRepository) {}

  async execute(id: number): Promise<UserNote> {
    const userNote = await this.repository.findById(id);
    return userNote;
  }
}

// Use case: update an existing UserNote entity.
// Uses BusinessObject lifecycle operations to ensure consistency and emit domain events.
export class UpdateUserNote {
  constructor(
    private repository: UserNoteRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateUserNoteInput): Promise<UserNote> {
    // Load existing entity before applying modifications.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<UserNote, "id">> = {
      ...data,
    };

    // BusinessObject manages update workflow, event handling, and audit logging.
    const bo = new BusinessObject<UserNote>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "UserNoteUpdated");
  }
}

// Use case: delete a UserNote entity. Throws if the deletion fails.
export class DeleteUserNote {
  constructor(private repository: UserNoteRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete user note with id ${id}`);
    }
  }
}

// Use case: retrieve all UserNote entities.
export class ListUserNotes {
  constructor(private repository: UserNoteRepository) {}

  async execute(): Promise<UserNote[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific UserNote aggregate.
// Filters events by aggregateId and the "UserNote" event type prefix.
export class GetUserNoteHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<UserNote>>(
      this.eventStore,
      id,
      "UserNote"
    );
  }
}
