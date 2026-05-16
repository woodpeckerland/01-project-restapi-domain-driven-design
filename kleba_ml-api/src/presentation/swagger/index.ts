import path from "path";
import { fileURLToPath } from "url";
import { mergeYamls } from "./utils";

// Resolve the current file path in an ESM environment.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories containing YAML fragments for schemas and paths.
const schemasDir = path.join(__dirname, "./schemas");
const pathsDir = path.join(__dirname, "./paths");

// Merge all YAML files within each directory into a single structure.
// This allows the API specification to remain modular and scalable.
const mergedSchemas = mergeYamls(schemasDir);
const mergedPaths = mergeYamls(pathsDir);

// Final OpenAPI document assembled from all modular YAML components.
export const swaggerDocument = {
  openapi: "3.1.0",

  info: {
    title: "Kleba ML API",
    version: "1.0.0",
    description: "API documentation for the Kleba ML backend",
  },

  // Server configuration used by Swagger UI.
  servers: [{ url: "http://localhost:3000" }],

  // Path definitions merged from YAML fragments.
  paths: mergedPaths.paths,

  // Component definitions (schemas, parameters, etc.) merged from YAML fragments.
  components: mergedSchemas.components,
};
