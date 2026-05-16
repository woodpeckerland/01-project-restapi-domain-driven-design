import { DomainEntity } from "./parent-entity";
import { MaterialComponent } from "./material-component-entity";

// Represents an Analysis domain entity stored in the system.
// Links an analysis to a project and provides a human-readable name.
export interface Analysis extends DomainEntity {
  name: string;
  projectId: number;
}

// Represents the result of a ML-based fracture classification.
// Stores the confidence score and references to the involved fracture and segmentation.
export interface Classification extends DomainEntity {
  percentageMatch: number;
  fractureId: number;
  segmentationId: number;
}

// Marker interface for material-related components (e.g., coating details).
export interface Coating extends MaterialComponent {}

// Represents a fracture type found in a sample, optionally with descriptive metadata.
export interface Fracture extends DomainEntity {
  type: string;
  description?: string;
}

// MaterialComponent specialization representing a glue type.
export interface Glue extends MaterialComponent {}

// Represents an image uploaded or generated within the system.
// Contains file URLs and classification-relevant metadata.
export interface Image extends DomainEntity {
  name: string;
  imgUrl: string;
  pairNumber: number;
  partDesignation: string;
}

// MaterialComponent specialization representing lamination information.
export interface Lamination extends MaterialComponent {}

// MaterialComponent specialization representing a raw material type.
export interface Material extends MaterialComponent {}

// Represents a user-created note with optional associations to project, analysis, or sample.
// Supports private visibility control.
export interface Note extends DomainEntity {
  title: string;
  content?: string;
  isPrivate: boolean;
  projectId?: number;
  analysisId?: number;
  sampleId?: number;
}

// Represents a project container used to group analyses and related resources.
export interface Project extends DomainEntity {
  name: string;
}

// Represents an annotated region within an image, including URLs to auxiliary representation formats.
export interface RegionOfInterest extends DomainEntity {
  name: string;
  imgUrl: string;
  svgUrl: string;
  jsonUrl: string;
  imageId: number;
}

// Represents a role within the authorization system.
export interface Role extends DomainEntity {
  type: string;
}

// Represents a physical sample including manufacturing metadata and material composition.
export interface Sample extends DomainEntity {
  name: string;
  manufacturer?: string;
  description?: string;
  isBent: boolean;
  materialId: number;
  glueId: number;
  laminationId?: number;
  coatingId?: number;
}

// Represents a segmentation result, including references to source ROI and auxiliary formats.
export interface Segmentation extends DomainEntity {
  name: string;
  imgUrl: string;
  svgUrl?: string;
  jsonUrl: string;
  regionOfInterestId: number;
}

// Represents a team grouping users within the system.
export interface Team extends DomainEntity {
  name: string;
}

// Represents an application user with authentication and organizational metadata.
export interface User extends DomainEntity {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  passwordHash: string;
  teamId?: number;
}
