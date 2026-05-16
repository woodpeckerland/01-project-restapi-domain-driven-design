import { Request, Response } from "express";
import { UserNoteRepository } from "../../infrastructure/repositories/user-note-repository";
import {
  CreateUserNote,
  GetUserNoteById,
  UpdateUserNote,
  DeleteUserNote,
  ListUserNotes,
  GetUserNoteHistory,
} from "../../application/use-cases/user-note-use-cases";
import {
  CreateUserNoteInput,
  UpdateUserNoteInput,
} from "../../domain/zod-schemas/user-note-zod-schema";

export class UserNoteController {
  // Repository responsible for persistence operations related to UserNote associations.
  private repository = new UserNoteRepository();

  // Creates a new link between a user and a note, including event logging.
  async createUserNote(
    req: Request<{}, {}, CreateUserNoteInput>,
    res: Response
  ) {
    const eventStore = req.eventStore!;
    const useCase = new CreateUserNote(this.repository, eventStore);
    const userNote = await useCase.execute(req.body);
    res.status(201).json({ result: userNote });
  }

  // Retrieves a specific UserNote association by ID.
  async getUserNoteById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const userNote = await new GetUserNoteById(this.repository).execute(id);
    res.status(200).json({ result: userNote });
  }

  // Updates an existing UserNote association and records the update in the event store.
  async updateUserNote(
    req: Request<{ id: string }, {}, UpdateUserNoteInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateUserNote(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Removes a UserNote association from the system.
  async deleteUserNote(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteUserNote(this.repository).execute(id);
    res.status(204).send();
  }

  // Returns all UserNote associations available in the system.
  async listUserNotes(_req: Request, res: Response) {
    const userNotes = await new ListUserNotes(this.repository).execute();
    res.status(200).json({ result: userNotes });
  }

  // Retrieves the complete event history for a specific UserNote aggregate.
  async getUserNoteHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetUserNoteHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
