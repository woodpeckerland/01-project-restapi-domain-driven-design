import { Router } from "express";
import { TeamController } from "../controllers/team-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createTeamSchema,
  updateTeamSchema,
} from "../../domain/zod-schemas/team-zod-schema";

const router = Router();
const controller = new TeamController();

// Creates a new team entity after validating the incoming payload.
router.post(
  "/",
  validate(createTeamSchema),
  asyncHandler(controller.createTeam.bind(controller))
);

// Updates an existing team entry using a validated partial payload.
router.put(
  "/:id",
  validate(updateTeamSchema),
  asyncHandler(controller.updateTeam.bind(controller))
);

// Retrieves the complete event history for a team, including audit logs.
router.get(
  "/:id/history",
  asyncHandler(controller.getTeamHistory.bind(controller))
);

// Loads a single team record by its unique identifier.
router.get("/:id", asyncHandler(controller.getTeamById.bind(controller)));

// Deletes a team entry. Produces a 204 No Content status when successful.
router.delete("/:id", asyncHandler(controller.deleteTeam.bind(controller)));

// Returns all team records stored in the database.
router.get("/", asyncHandler(controller.listTeams.bind(controller)));

export default router;
