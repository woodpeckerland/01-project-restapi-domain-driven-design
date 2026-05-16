import { db } from "../db/singleton-db";
import { image } from "../drizzle-schemas/image";
import { Image } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the Image entity.
// Extends BaseRepository to provide typed CRUD operations for image records.
export class ImageRepository extends BaseRepository<Image, typeof image> {
  // Drizzle table reference used internally by the base class.
  protected table = image;

  constructor() {
    // Inject the shared DB instance and configure logging context.
    super(db, "Image");
  }
}
