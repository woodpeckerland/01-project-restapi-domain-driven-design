import { Application } from "express";

// Resource routes
import analysisRoutes from "./analysis-routes";
import classificationRoutes from "./classification-routes";
import coatingRoutes from "./coating-routes";
import fractureRoutes from "./fracture-routes";
import glueRoutes from "./glue-routes";
import imageRoutes from "./image-routes";
import regionOfInterestRoutes from "./region-of-interest";
import laminationRoutes from "./lamination-routes";
import materialRoutes from "./material-routes";
import noteRoutes from "./note-routes";
import projectRoutes from "./project-routes";
import roleRoutes from "./role-routes";
import sampleRoutes from "./sample-routes";
import segmentationRoutes from "./segmentation-routes";
import teamRoutes from "./team-routes";
import userRoutes from "./user-routes";

// Join-entities
import sampleAnalysisRoutes from "./sample-analysis-routes";
import userAnalysisRoutes from "./user-analysis-routes";
import userRegionOfInterestRoutes from "./user-region-of-interest-routes";
import userNoteRoutes from "./user-note-routes";
import userProjectRoutes from "./user-project-routes";
import userRoleRoutes from "./user-role-routes";
import userSampleRoutes from "./user-sample-routes";
import userSegmentationRoutes from "./user-segmentation-routes";

export default function registerRoutes(app: Application) {
  // Provides a simple root endpoint for basic health checks or connectivity tests.
  app.get("/", (_req, res) => {
    res.send("Hello world!");
  });

  // Mounts all domain resource routes under their respective base paths.
  app.use("/analyses", analysisRoutes);
  app.use("/classifications", classificationRoutes);
  app.use("/coatings", coatingRoutes);
  app.use("/fractures", fractureRoutes);
  app.use("/glues", glueRoutes);
  app.use("/images", imageRoutes);
  app.use("/regions-of-interest", regionOfInterestRoutes);
  app.use("/laminations", laminationRoutes);
  app.use("/materials", materialRoutes);
  app.use("/notes", noteRoutes);
  app.use("/projects", projectRoutes);
  app.use("/roles", roleRoutes);
  app.use("/samples", sampleRoutes);
  app.use("/segmentations", segmentationRoutes);
  app.use("/teams", teamRoutes);
  app.use("/users", userRoutes);

  // Registers join-entity routes, used for modeling many-to-many relations.
  app.use("/sample-analyses", sampleAnalysisRoutes);
  app.use("/user-analyses", userAnalysisRoutes);
  app.use("/user-regions-of-interest", userRegionOfInterestRoutes);
  app.use("/user-notes", userNoteRoutes);
  app.use("/user-projects", userProjectRoutes);
  app.use("/user-roles", userRoleRoutes);
  app.use("/user-samples", userSampleRoutes);
  app.use("/user-segmentations", userSegmentationRoutes);
}
