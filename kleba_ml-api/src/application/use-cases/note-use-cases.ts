import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Note } from "../../domain/entities/entities";
import { NoteRepository } from "../../infrastructure/repositories/note-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateNoteInput,
  UpdateNoteInput,
} from "../../domain/zod-schemas/note-zod-schema";

// Use case: create a new Note entity and persist it using the BusinessObject abstraction.
// Automatically handles audit logging and domain event emission.
export class CreateNote {
  constructor(
    private repository: NoteRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateNoteInput): Promise<Note> {
    const now = new Date();

    // Prepare entity payload without ID; repository assigns the ID.
    const note: Omit<Note, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject orchestrates persistence, audit logging, and event handling.
    const bo = new BusinessObject<Note>(note, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Note entity by its primary identifier.
export class GetNoteById {
  constructor(private repository: NoteRepository) {}

  async execute(id: number): Promise<Note> {
    const note = await this.repository.findById(id);
    return note;
  }
}

// Use case: update an existing Note entity.
// Uses BusinessObject lifecycle operations for consistency and domain event handling.
export class UpdateNote {
  constructor(
    private repository: NoteRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateNoteInput): Promise<Note> {
    // Load current entity state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Note, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject to manage update workflow and emit events.
    const bo = new BusinessObject<Note>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "NoteUpdated");
  }
}

// Use case: delete a Note entity. Throws if deletion fails.
export class DeleteNote {
  constructor(private repository: NoteRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete note with id ${id}`);
    }
  }
}

// Use case: retrieve all Note entities.
export class ListNotes {
  constructor(private repository: NoteRepository) {}

  async execute(): Promise<Note[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Note aggregate.
// Filters events by aggregateId and the "Note" event type prefix.
export class GetNoteHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Note>>(this.eventStore, id, "Note");
  }
}
