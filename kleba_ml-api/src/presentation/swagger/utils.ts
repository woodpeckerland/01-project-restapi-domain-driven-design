import fs from "fs";
import path from "path";
import YAML from "yamljs";

interface MergedDoc {
  paths: Record<string, any>;
  components: {
    schemas: Record<string, any>;
  };
}

// Loads and merges all OpenAPI YAML fragments from the given directory.
// The function enables modular API documentation by combining individual
// path and schema definitions into a single unified structure.
export function mergeYamls(dir: string): MergedDoc {
  // Collect all YAML files in the target directory for merging.
  const files = fs.readdirSync(dir).filter((file) => file.endsWith(".yaml"));

  return (
    files
      // Load each file into memory as a YAML-parsed JavaScript object.
      .map((file) => YAML.load(path.join(dir, file)))
      // Merge all loaded documents into a consolidated OpenAPI structure.
      .reduce(
        (accumulator: MergedDoc, doc: any) => {
          // Merge path definitions when the document contains "paths".
          if (doc.paths) {
            accumulator.paths = { ...accumulator.paths, ...doc.paths };
          }

          // Merge component schemas when present under "components.schemas".
          if (doc.components && doc.components.schemas) {
            accumulator.components.schemas = {
              ...accumulator.components.schemas,
              ...doc.components.schemas,
            };
          }

          return accumulator;
        },
        // Base structure for paths and component schemas.
        { paths: {}, components: { schemas: {} } }
      )
  );
}
