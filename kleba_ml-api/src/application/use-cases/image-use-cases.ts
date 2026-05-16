import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Image } from "../../domain/entities/entities";
import { ImageRepository } from "../../infrastructure/repositories/image-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateImageInput,
  UpdateImageInput,
} from "../../domain/zod-schemas/image-zod-schema";

// Use case: create a new Image entity and persist it using the BusinessObject abstraction.
// Automatically handles audit logging and emits domain events.
export class CreateImage {
  constructor(
    private repository: ImageRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateImageInput): Promise<Image> {
    const now = new Date();

    // Construct entity payload without ID; repository assigns the ID upon save.
    const image: Omit<Image, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject encapsulates persistence logic and event handling.
    const bo = new BusinessObject<Image>(image, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a single Image entity by its primary identifier.
export class GetImageById {
  constructor(private repository: ImageRepository) {}

  async execute(id: number): Promise<Image> {
    const image = await this.repository.findById(id);
    return image;
  }
}

// Use case: update an existing Image entity.
// Leverages BusinessObject lifecycle operations for consistency and logging.
export class UpdateImage {
  constructor(
    private repository: ImageRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateImageInput): Promise<Image> {
    // Load the current entity state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Image, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject to manage update workflow and emit events.
    const bo = new BusinessObject<Image>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "ImageUpdated");
  }
}

// Use case: delete an Image entity. Throws if deletion was not successful.
export class DeleteImage {
  constructor(private repository: ImageRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete image with id ${id}`);
    }
  }
}

// Use case: retrieve all Image entities.
export class ListImages {
  constructor(private repository: ImageRepository) {}

  async execute(): Promise<Image[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events associated with a specific Image aggregate.
// Filters events by aggregateId and the "Image" type prefix.
export class GetImageHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Image>>(this.eventStore, id, "Image");
  }
}
