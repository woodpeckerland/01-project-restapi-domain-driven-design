import { Router } from "express";
import { UserAnalysisController } from "../controllers/user-analysis-controller";
import { asyncHandler } from "../utils/async-handler-utils";
import { validate } from "../middleware/validation-middleware";
import {
  createUserAnalysisSchema,
  updateUserAnalysisSchema,
} from "../../domain/zod-schemas/user-analysis-zod-schema";

const router = Router();
const controller = new UserAnalysisController();

// Creates a new user–analysis link after validating the request body.
// This link models a many-to-many association between users and analyses.
router.post(
  "/",
  validate(createUserAnalysisSchema),
  asyncHandler(controller.createUserAnalysis.bind(controller))
);

// Updates an existing user–analysis link using a validated payload.
router.put(
  "/:id",
  validate(updateUserAnalysisSchema),
  asyncHandler(controller.updateUserAnalysis.bind(controller))
);

// Retrieves all domain events associated with this link, useful for audit trails.
router.get(
  "/:id/history",
  asyncHandler(controller.getUserAnalysisHistory.bind(controller))
);

// Fetches a single user–analysis link by its unique identifier.
router.get(
  "/:id",
  asyncHandler(controller.getUserAnalysisById.bind(controller))
);

// Deletes the specified user–analysis link.
// Returns HTTP 204 on successful deletion.
router.delete(
  "/:id",
  asyncHandler(controller.deleteUserAnalysis.bind(controller))
);

// Lists all user–analysis link entities currently stored.
router.get("/", asyncHandler(controller.listUserAnalyses.bind(controller)));

export default router;
