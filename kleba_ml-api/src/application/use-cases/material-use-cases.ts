import crypto from "crypto";
import { DomainEventStore, BusinessObject } from "@gfai/atlas-data";
import { Material } from "../../domain/entities/entities";
import { MaterialRepository } from "../../infrastructure/repositories/material-repository";
import { getEventsByTypePrefix } from "../../infrastructure/utils/type-prefix-filter";
import {
  CreateMaterialInput,
  UpdateMaterialInput,
} from "../../domain/zod-schemas/material-zod-schema";

// Use case: create a new Material entity and persist it using the BusinessObject abstraction.
// Automatically handles audit logging and emits domain events.
export class CreateMaterial {
  constructor(
    private repository: MaterialRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(data: CreateMaterialInput): Promise<Material> {
    const now = new Date();

    // Prepare entity payload without ID; repository assigns the ID.
    const material: Omit<Material, "id"> = {
      ...data,
      uuid: crypto.randomUUID(),
      createdAt: now,
    };

    // BusinessObject coordinates persistence, event handling, and audit logging.
    const bo = new BusinessObject<Material>(material, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.save();
  }
}

// Use case: retrieve a Material entity by its primary identifier.
export class GetMaterialById {
  constructor(private repository: MaterialRepository) {}

  async execute(id: number): Promise<Material> {
    const material = await this.repository.findById(id);
    return material;
  }
}

// Use case: update an existing Material entity.
// Uses BusinessObject lifecycle methods for consistency and domain event emission.
export class UpdateMaterial {
  constructor(
    private repository: MaterialRepository,
    private eventStore: DomainEventStore
  ) {}

  async execute(id: number, data: UpdateMaterialInput): Promise<Material> {
    // Load current entity state.
    const existing = await this.repository.findById(id);

    const updatedData: Partial<Omit<Material, "id">> = {
      ...data,
    };

    // Wrap entity in a BusinessObject to manage update workflow and audit logging.
    const bo = new BusinessObject<Material>(existing, {
      repository: this.repository,
      eventStore: this.eventStore,
      isAuditLoggingEnabled: true,
    });

    return await bo.update(updatedData, "MaterialUpdated");
  }
}

// Use case: delete a Material entity. Throws if the operation fails.
export class DeleteMaterial {
  constructor(private repository: MaterialRepository) {}

  async execute(id: number): Promise<void> {
    const success = await this.repository.delete(id);
    if (!success) {
      throw new Error(`Failed to delete material with id ${id}`);
    }
  }
}

// Use case: retrieve all Material entities.
export class ListMaterials {
  constructor(private repository: MaterialRepository) {}

  async execute(): Promise<Material[]> {
    return this.repository.findAll();
  }
}

// Use case: retrieve historical domain events for a specific Material aggregate.
// Filters events by aggregateId and the "Material" type prefix.
export class GetMaterialHistory {
  constructor(private eventStore: DomainEventStore) {}

  async execute(id: number) {
    return getEventsByTypePrefix<Partial<Material>>(
      this.eventStore,
      id,
      "Material"
    );
  }
}
