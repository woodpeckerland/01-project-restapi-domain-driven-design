import { DomainValueObject } from "./parent-value-object";
import { UserLink } from "./user-link-value-object";

// Represents the association between a Sample and an Analysis.
export interface SampleAnalysis extends DomainValueObject {
  analysisId: number;
  sampleId: number;
}

// Links a user to an analysis they have created, modified, or interacted with.
export interface UserAnalysis extends UserLink {
  analysisId: number;
}

// Links a user to a note they own or are associated with.
export interface UserNote extends UserLink {
  noteId: number;
}

// Links a user to a project, typically used for authorization or ownership.
export interface UserProject extends UserLink {
  projectId: number;
}

// Links a user to a Region of Interest (ROI), used for tracking manual annotations.
export interface UserRegionOfInterest extends UserLink {
  regionOfInterestId: number;
}

// Links a user to a system role (e.g., Admin, Researcher).
export interface UserRole extends UserLink {
  roleId: number;
}

// Links a user to a sample they uploaded or work with.
export interface UserSample extends UserLink {
  sampleId: number;
}

// Links a user to a segmentation, typically representing user-generated segmentation data.
export interface UserSegmentation extends UserLink {
  segmentationId: number;
}
