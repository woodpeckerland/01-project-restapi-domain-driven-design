export class Logger {
  private context: string;

  constructor(context: string) {
    // Defines the logging scope (e.g., repository or service name)
    // to prepend context information to each log entry.
    this.context = context;
  }

  // Logs informational messages, typically for high-level application flow.
  info(message: string, meta?: any) {
    console.info(`[INFO] [${this.context}] ${message}`, meta ?? "");
  }

  // Logs debug messages, enabled only in development mode to reduce noise in production.
  debug(message: string, meta?: any) {
    if (process.env.NODE_ENV === "development") {
      console.debug(`[DEBUG] [${this.context}] ${message}`, meta ?? "");
    }
  }

  // Logs warnings for recoverable or unexpected states.
  warn(message: string, meta?: any) {
    console.warn(`[WARN] [${this.context}] ${message}`, meta ?? "");
  }

  // Logs errors for failed operations or exceptional conditions.
  error(message: string, meta?: any) {
    console.error(`[ERROR] [${this.context}] ${message}`, meta ?? "");
  }
}
