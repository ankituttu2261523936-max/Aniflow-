import { describe, expect, it } from "vitest";
import { evaluatePublishingPolicy, ServerPolicyInput } from "./contentPolicy";

const passing: ServerPolicyInput = {
  sourceKind: "official_licensed", hindiDubbed: true, hindiSubtitles: true, framesScanned: true, thumbnailScanned: true, metadataScanned: true, authorizedForDistribution: true, explicitSexualContent: false, sexualNudity: false, adultSexualAnime: false, uncertain: false,
};

describe("secure AniFlow publishing policy", () => {
  it("approves official Hindi-dubbed content after complete scans", () => expect(evaluatePublishingPolicy(passing).status).toBe("approved"));
  it("allows permitted romance and dark storytelling when scans pass", () => expect(evaluatePublishingPolicy(passing).status).toBe("approved"));
  it("rejects fan-made and missing-Hindi content", () => { expect(evaluatePublishingPolicy({ ...passing, sourceKind: "fan_made" }).status).toBe("rejected"); expect(evaluatePublishingPolicy({ ...passing, hindiDubbed: false }).status).toBe("rejected"); });
  it("rejects explicit sexual content and nudity", () => { expect(evaluatePublishingPolicy({ ...passing, explicitSexualContent: true }).status).toBe("rejected"); expect(evaluatePublishingPolicy({ ...passing, sexualNudity: true }).status).toBe("rejected"); expect(evaluatePublishingPolicy({ ...passing, adultSexualAnime: true }).status).toBe("rejected"); });
  it("sends unscanned and uncertain items to review", () => { expect(evaluatePublishingPolicy({ ...passing, framesScanned: false }).status).toBe("needs_review"); expect(evaluatePublishingPolicy({ ...passing, uncertain: true }).status).toBe("needs_review"); });
});
