import { db } from "../db/singleton-db";
import { regionOfInterest } from "../drizzle-schemas/region-of-interest";
import { RegionOfInterest } from "../../domain/entities/entities";
import { BaseRepository } from "./base-repository";

// Repository for the RegionOfInterest entity.
// Extends BaseRepository to expose typed CRUD operations for ROI records.
export class RegionOfInterestRepository extends BaseRepository<
  RegionOfInterest,
  typeof regionOfInterest
> {
  // Drizzle table reference used by the base class.
  protected table = regionOfInterest;

  constructor() {
    // Inject shared DB instance and configure repository-specific logging context.
    super(db, "RegionOfInterest");
  }
}
