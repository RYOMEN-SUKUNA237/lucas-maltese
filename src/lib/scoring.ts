/**
 * Client-side mirror of the SQL rubric in
 * supabase/migrations/0002_functions.sql -> score_application().
 *
 * This exists only to render a live preview in the application form and in
 * the dashboard. The authoritative score is always the one the database
 * trigger computes on insert, which is why the trigger overwrites whatever
 * a client sends. Keep the two in step when the rubric changes.
 */
import type { ScoreFactor } from "./database.types";

export interface ScoreInput {
  ownership?: string | null;
  landlordAllows?: string | null;
  homeType?: string | null;
  fencedSpace?: string | null;
  hoursAlone?: number | null;
  adultCount?: number | null;
  ownedBefore?: boolean | null;
  previousDogHistory?: string | null;
  willReturn?: boolean;
  willSpayNeuter?: boolean;
  understandsDecline?: boolean;
  travelCare?: string | null;
  dogSleeps?: string | null;
}

export interface ScoreResult {
  score: number;
  breakdown: ScoreFactor[];
}

const len = (s: string | null | undefined) => (s ?? "").trim().length;

export function scoreApplication(input: ScoreInput): ScoreResult {
  const breakdown: ScoreFactor[] = [];
  let total = 0;

  const add = (label: string, points: number, max: number, reason: string) => {
    breakdown.push({ label, points, max, reason });
    total += points;
  };

  // Housing security (max 1.5)
  if (input.ownership === "own") {
    add("Housing security", 1.5, 1.5, "Owns their home");
  } else if (input.ownership === "rent" && input.landlordAllows === "yes") {
    add("Housing security", 1.0, 1.5, "Renting with written landlord permission");
  } else if (input.ownership === "rent" && input.landlordAllows === "unsure") {
    add("Housing security", 0.25, 1.5, "Renting, landlord permission unconfirmed");
  } else {
    add("Housing security", 0, 1.5, "Renting without landlord permission");
  }

  // Home type (max 1.0)
  if (input.homeType === "house" || input.homeType === "compound") {
    add("Home type", 1.0, 1.0, "House or compound");
  } else if (input.homeType === "apartment") {
    add("Home type", 0.5, 1.0, "Apartment");
  } else {
    add("Home type", 0, 1.0, "Home type not given");
  }

  // Secure outdoor space (max 1.5)
  if (input.fencedSpace === "yes") {
    add("Secure outdoor space", 1.5, 1.5, "Fully enclosed outdoor space");
  } else if (input.fencedSpace === "partial") {
    add("Secure outdoor space", 0.75, 1.5, "Partially enclosed outdoor space");
  } else {
    add("Secure outdoor space", 0, 1.5, "No enclosed outdoor space");
  }

  // Hours alone (max 2.0) - the heaviest single factor for a companion breed
  const hours = input.hoursAlone ?? 0;
  if (hours <= 2) add("Hours alone", 2.0, 2.0, `${hours}h alone per day`);
  else if (hours <= 4) add("Hours alone", 1.5, 2.0, `${hours}h alone per day`);
  else if (hours <= 6) add("Hours alone", 1.0, 2.0, `${hours}h alone per day`);
  else if (hours <= 8) add("Hours alone", 0.5, 2.0, `${hours}h alone per day`);
  else add("Hours alone", 0, 2.0, `${hours}h alone per day - too long for this breed`);

  // Household support (max 1.0)
  const adults = input.adultCount ?? 0;
  if (adults >= 2) add("Household support", 1.0, 1.0, `${adults} adults in the household`);
  else if (adults === 1) add("Household support", 0.5, 1.0, "Single-adult household");
  else add("Household support", 0, 1.0, "Household size not given");

  // Dog experience (max 1.5)
  if (input.ownedBefore && len(input.previousDogHistory) >= 60) {
    add("Dog experience", 1.5, 1.5, "Previous owner, detailed history given");
  } else if (input.ownedBefore) {
    add("Dog experience", 1.0, 1.5, "Previous dog owner");
  } else {
    add("Dog experience", 0.25, 1.5, "First-time dog owner");
  }

  // Commitments (max 1.0)
  if (input.willReturn && input.willSpayNeuter && input.understandsDecline) {
    add("Commitments", 1.0, 1.0, "All three commitments accepted");
  } else {
    add("Commitments", 0, 1.0, "Commitments incomplete");
  }

  // Care planning (max 0.5)
  if (len(input.travelCare) >= 40 && len(input.dogSleeps) >= 20) {
    add("Care planning", 0.5, 0.5, "Sleeping and travel arrangements described in detail");
  } else if (len(input.travelCare) >= 20) {
    add("Care planning", 0.25, 0.5, "Care arrangements described briefly");
  } else {
    add("Care planning", 0, 0.5, "Care arrangements not described");
  }

  return {
    score: Math.round(Math.min(10, Math.max(0, total)) * 10) / 10,
    breakdown,
  };
}

/** Traffic-light band used consistently by the card, dot and detail panel. */
export function scoreBand(score: number): "strong" | "fair" | "weak" {
  if (score >= 8) return "strong";
  if (score >= 6) return "fair";
  return "weak";
}
