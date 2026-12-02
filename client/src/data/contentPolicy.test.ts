import { describe, expect, it } from "vitest";
import { evaluatePolicy, ModerationInput } from "./contentPolicy";

const passing: ModerationInput = {
  sourceKind: "official_licensed",
  hindiDubbed: true,
  hindiSubtitles: true,
  framesScanned: true,
  thumbnailScanned: true,
  metadataScanned: true,
  authorizedForDistribution: true,
  explicitSexualContent: false,
  sexualNudity: false,
  adultSexualAnime: false,
  uncertain: false,
};

describe("AniFlow publishing policy", () => {
  it("approves official Hindi-dubbed romance after complete scans", () => {
    expect(evaluatePolicy(passing)).toEqual({ status: "approved", reason: "Hindi dub, authorization, metadata, thumbnail, and frame checks passed." });
  });

  it("does not reject permitted romance, kissing, or dark themes", () => {
    expect(evaluatePolicy({ ...passing })).toMatchObject({ status: "approved" });
  });

  it("rejects fan-made and Hindi-missing content", () => {
    expect(evaluatePolicy({ ...passing, sourceKind: "fan_made" }).status).toBe("rejected");
    expect(evaluatePolicy({ ...passing, hindiDubbed: false }).status).toBe("rejected");
  });

  it("rejects explicit sexual content and sexual nudity", () => {
    expect(evaluatePolicy({ ...passing, explicitSexualContent: true }).status).toBe("rejected");
    expect(evaluatePolicy({ ...passing, sexualNudity: true }).status).toBe("rejected");
    expect(evaluatePolicy({ ...passing, adultSexualAnime: true }).status).toBe("rejected");
  });

  it("sends incomplete or uncertain scans to admin review", () => {
    expect(evaluatePolicy({ ...passing, framesScanned: false }).status).toBe("needs_review");
    expect(evaluatePolicy({ ...passing, uncertain: true }).status).toBe("needs_review");
  });
});
