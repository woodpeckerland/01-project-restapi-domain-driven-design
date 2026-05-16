import { Request, Response } from "express";
import { NoteRepository } from "../../infrastructure/repositories/note-repository";
import {
  CreateNote,
  GetNoteById,
  UpdateNote,
  DeleteNote,
  ListNotes,
  GetNoteHistory,
} from "../../application/use-cases/note-use-cases";
import {
  CreateNoteInput,
  UpdateNoteInput,
} from "../../domain/zod-schemas/note-zod-schema";

export class NoteController {
  // Repository responsible for persistence operations on Note entities.
  private repository = new NoteRepository();

  // Creates a new Note entity and persists it via the corresponding use case.
  async createNote(req: Request<{}, {}, CreateNoteInput>, res: Response) {
    const eventStore = req.eventStore!; // Injected event store for audit logging
    const useCase = new CreateNote(this.repository, eventStore);
    const note = await useCase.execute(req.body);
    res.status(201).json({ result: note });
  }

  // Fetches a single Note entity using its numeric identifier.
  async getNoteById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const note = await new GetNoteById(this.repository).execute(id);
    res.status(200).json({ result: note });
  }

  // Applies updates to an existing Note entity.
  async updateNote(
    req: Request<{ id: string }, {}, UpdateNoteInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateNote(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a Note entity from the database.
  async deleteNote(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteNote(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all stored Note entities.
  async listNotes(_req: Request, res: Response) {
    const notes = await new ListNotes(this.repository).execute();
    res.status(200).json({ result: notes });
  }

  // Retrieves all domain events related to the specified Note entity.
  async getNoteHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetNoteHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
