export type SourceKind = "official_licensed" | "fan_made" | "unknown";
export type ModerationStatus = "approved" | "needs_review" | "rejected" | "queued";
export type PolicyFilter =
  | "hindi_dubbed_only"
  | "romance_allowed"
  | "dark_allowed"
  | "explicit_blocked"
  | "needs_review"
  | "new_hindi_dubs";

export const allowedThemes = [
  "romance",
  "kissing",
  "comedy",
  "fantasy",
  "adventure",
  "action",
  "horror",
  "thriller",
  "dark",
] as const;

export type ModerationInput = {
  sourceKind: SourceKind;
  hindiDubbed: boolean;
  hindiSubtitles: boolean;
  framesScanned: boolean;
  thumbnailScanned: boolean;
  metadataScanned: boolean;
  authorizedForDistribution: boolean;
  explicitSexualContent: boolean;
  sexualNudity: boolean;
  adultSexualAnime: boolean;
  uncertain: boolean;
};

export function evaluatePolicy(input: ModerationInput): { status: ModerationStatus; reason: string } {
  if (input.sourceKind === "fan_made") return { status: "rejected", reason: "Fan-made content is not accepted. Official/licensed source required." };
  if (input.sourceKind !== "official_licensed" || !input.authorizedForDistribution) return { status: "rejected", reason: "Official authorization for distribution could not be confirmed." };
  if (!input.hindiDubbed) return { status: "rejected", reason: "Hindi audio dub is required. Japanese-only or English-only content is not published." };
  if (input.explicitSexualContent || input.sexualNudity || input.adultSexualAnime) return { status: "rejected", reason: "Explicit sexual, pornographic, sexual nudity, or adult sexual content is prohibited." };
  if (input.uncertain || !input.framesScanned || !input.thumbnailScanned || !input.metadataScanned) return { status: "needs_review", reason: "Required scan checks are incomplete or uncertain. Admin review is required before publishing." };
  return { status: "approved", reason: "Hindi dub, authorization, metadata, thumbnail, and frame checks passed." };
}

export function statusLabel(status: ModerationStatus) {
  return status === "approved" ? "Approved" : status === "needs_review" ? "Needs admin review" : status === "rejected" ? "Rejected" : "Queued";
}
