import { Request, Response } from "express";
import { ImageRepository } from "../../infrastructure/repositories/image-repository";
import {
  CreateImage,
  GetImageById,
  UpdateImage,
  DeleteImage,
  ListImages,
  GetImageHistory,
} from "../../application/use-cases/image-use-cases";
import {
  CreateImageInput,
  UpdateImageInput,
} from "../../domain/zod-schemas/image-zod-schema";

export class ImageController {
  // Repository instance providing database access for Image entities.
  private repository = new ImageRepository();

  // Creates a new Image entity and persists it using the corresponding use case.
  async createImage(req: Request<{}, {}, CreateImageInput>, res: Response) {
    const eventStore = req.eventStore!; // Event store injected via middleware
    const useCase = new CreateImage(this.repository, eventStore);
    const image = await useCase.execute(req.body);
    res.status(201).json({ result: image });
  }

  // Retrieves a single Image entity based on its numeric identifier.
  async getImageById(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const image = await new GetImageById(this.repository).execute(id);
    res.status(200).json({ result: image });
  }

  // Updates an existing Image entity with the provided request data.
  async updateImage(
    req: Request<{ id: string }, {}, UpdateImageInput>,
    res: Response
  ) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const useCase = new UpdateImage(this.repository, eventStore);
    const updated = await useCase.execute(id, req.body);
    res.status(200).json({ result: updated });
  }

  // Deletes an Image entity identified by its ID.
  async deleteImage(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    await new DeleteImage(this.repository).execute(id);
    res.status(204).send();
  }

  // Lists all Image entities stored in the system.
  async listImages(_req: Request, res: Response) {
    const images = await new ListImages(this.repository).execute();
    res.status(200).json({ result: images });
  }

  // Fetches the event-sourced history of an Image entity.
  async getImageHistory(req: Request<{ id: string }>, res: Response) {
    const id = Number(req.params.id);
    const eventStore = req.eventStore!;
    const history = await new GetImageHistory(eventStore).execute(id);
    res.status(200).json({ result: history });
  }
}
