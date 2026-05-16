import { eq } from "drizzle-orm";
import { DatabaseError } from "../errors/infrastructure-errors";
import {
  DomainNotFoundError,
  DomainValidationError,
} from "../../domain/errors/domain-errors";
import { LoggerProvider } from "../../shared/utils/logger-provider";

// Generic base repository providing CRUD operations for all entities.
// Implements a consistent error-handling strategy, SQL constraint detection,
// and structured logging. Domain-specific repositories extend this class.
export abstract class BaseRepository<Entity, Table> extends LoggerProvider {
  // Concrete repositories must provide the Drizzle table reference.
  protected abstract table: Table;

  protected constructor(
    protected readonly db: any,
    private readonly entityName: string
  ) {
    // Prefix logger context with the repository name for consistent tracing.
    super(`${entityName}Repository`);
  }

  // Helper to retrieve the ID column of the table.
  // Allows repositories to override this if needed.
  protected getIdColumn(table: any) {
    return table.id;
  }

  // Create a new entity in the database.
  async create(entity: Entity): Promise<Entity> {
    try {
      const result = await this.db
        .insert(this.table)
        .values(entity as any)
        .returning();

      this.logger.debug("create executed", entity);
      return result[0] as Entity;
    } catch (err: any) {
      this.logger.error("create failed", err);

      // Detect SQLite constraint violations (unique, not-null, foreign key).
      if (err.code?.startsWith("SQLITE_CONSTRAINT")) {
        throw new DomainValidationError(
          `${this.entityName} violates a data constraint`
        );
      }

      throw new DatabaseError(err.message);
    }
  }

  // Retrieve a single entity by its ID.
  async findById(id: number): Promise<Entity> {
    try {
      const result = await this.db
        .select()
        .from(this.table)
        .where(eq(this.getIdColumn(this.table), id))
        .limit(1);

      this.logger.debug("findById executed", { id });

      if (!result.length) {
        // Aligns with DDD rule: missing aggregate → explicit domain error.
        throw new DomainNotFoundError(
          `${this.entityName} with id ${id} not found`
        );
      }

      return result[0] as Entity;
    } catch (err: any) {
      this.logger.error("findById failed", err);

      if (err instanceof DomainNotFoundError) {
        throw err;
      }

      throw new DatabaseError(err.message);
    }
  }

  // Retrieve all entities for this table.
  async findAll(): Promise<Entity[]> {
    try {
      const result = await this.db.select().from(this.table);
      this.logger.debug("findAll executed");
      return result as Entity[];
    } catch (err: any) {
      this.logger.error("findAll failed", err);
      throw new DatabaseError(err.message);
    }
  }

  // Update an entity by ID and return the updated record.
  async update(
    id: number,
    updates: Partial<Omit<Entity, "id">>
  ): Promise<Entity> {
    try {
      const result = await this.db
        .update(this.table)
        .set(updates as any)
        .where(eq(this.getIdColumn(this.table), id))
        .returning();

      this.logger.debug("update executed", { id, updates });

      if (!result.length) {
        throw new DomainNotFoundError(
          `${this.entityName} with id ${id} not found`
        );
      }

      return result[0] as Entity;
    } catch (err: any) {
      this.logger.error("update failed", err);

      if (err instanceof DomainNotFoundError) {
        throw err;
      }

      // Map SQLite constraint errors to domain-level validation errors.
      if (err.code?.startsWith("SQLITE_CONSTRAINT")) {
        throw new DomainValidationError(
          `${this.entityName} violates a data constraint`
        );
      }

      throw new DatabaseError(err.message);
    }
  }

  // Delete an entity by ID. Returns `true` if something was deleted.
  async delete(id: number): Promise<boolean> {
    try {
      const result = await this.db
        .delete(this.table)
        .where(eq(this.getIdColumn(this.table), id))
        .returning();

      this.logger.debug("delete executed", { id });

      return result.length > 0;
    } catch (err: any) {
      this.logger.error("delete failed", err);
      throw new DatabaseError(err.message);
    }
  }
}
