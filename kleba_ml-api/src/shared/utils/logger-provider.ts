import { Logger } from "./logger";

// Base class that provides a dedicated Logger instance.
// Classes extending this can log messages with a consistent contextual prefix.
export abstract class LoggerProvider {
  protected readonly logger: Logger;

  protected constructor(context: string) {
    // Creates a logger scoped to the given context (e.g., repository or service name).
    this.logger = new Logger(context);
  }
}
