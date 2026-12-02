export type ServerPolicyInput = {
  sourceKind: "official_licensed" | "fan_made" | "unknown";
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

export function evaluatePublishingPolicy(input: ServerPolicyInput) {
  if (input.sourceKind === "fan_made") return { status: "rejected", reason: "Fan-made content is not accepted." } as const;
  if (input.sourceKind !== "official_licensed" || !input.authorizedForDistribution) return { status: "rejected", reason: "Official authorization for distribution is required." } as const;
  if (!input.hindiDubbed) return { status: "rejected", reason: "Hindi audio dub is required." } as const;
  if (input.explicitSexualContent || input.sexualNudity || input.adultSexualAnime) return { status: "rejected", reason: "Explicit sexual, pornographic, sexual nudity, or adult sexual content is prohibited." } as const;
  if (input.uncertain || !input.framesScanned || !input.thumbnailScanned || !input.metadataScanned) return { status: "needs_review", reason: "Incomplete or uncertain AI moderation requires admin review." } as const;
  return { status: "approved", reason: "Authorized Hindi-dubbed content passed all required moderation checks." } as const;
}
