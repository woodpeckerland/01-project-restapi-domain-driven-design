import { Router } from "express";
import { ProjectController } from "../controllers/project-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../../domain/zod-schemas/project-zod-schema";

const router = Router();
const controller = new ProjectController();

// Creates a new project entity after validating the request body.
router.post(
  "/",
  validate(createProjectSchema),
  asyncHandler(controller.createProject.bind(controller))
);

// Updates an existing project entry using validated partial input.
router.put(
  "/:id",
  validate(updateProjectSchema),
  asyncHandler(controller.updateProject.bind(controller))
);

// Returns the event history for a specific project (audit log).
router.get(
  "/:id/history",
  asyncHandler(controller.getProjectHistory.bind(controller))
);

// Retrieves a single project by its ID.
router.get("/:id", asyncHandler(controller.getProjectById.bind(controller)));

// Deletes a project. Responds with 204 on successful removal.
router.delete("/:id", asyncHandler(controller.deleteProject.bind(controller)));

// Lists all project entities stored in the system.
router.get("/", asyncHandler(controller.listProjects.bind(controller)));

export default router;
