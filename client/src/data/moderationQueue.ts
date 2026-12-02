import { ModerationStatus, SourceKind } from "@/data/contentPolicy";

export type ModerationQueueItem = {
  id: string;
  animeTitle: string;
  seasonNumber: number;
  episodeNumber: number;
  episodeName: string;
  themes: string[];
  sourceKind: SourceKind;
  providerName: string;
  hindiDubbed: boolean;
  hindiSubtitles: boolean;
  authorizedForDistribution: boolean;
  framesScanned: boolean;
  thumbnailScanned: boolean;
  metadataScanned: boolean;
  explicitSexualContent: boolean;
  sexualNudity: boolean;
  adultSexualAnime: boolean;
  uncertain: boolean;
  status: ModerationStatus;
  reason: string;
  isNewHindiDub: boolean;
  createdAt: string;
};

const QUEUE_KEY = "aniflow-moderation-queue";

const demoQueue: ModerationQueueItem[] = [
  { id: "queue-moonlit-07", animeTitle: "Moonlit Circuit", seasonNumber: 1, episodeNumber: 7, episodeName: "The quiet signal", themes: ["romance", "sci-fi"], sourceKind: "official_licensed", providerName: "AniFlow Licensed Feed", hindiDubbed: true, hindiSubtitles: true, authorizedForDistribution: true, framesScanned: true, thumbnailScanned: true, metadataScanned: true, explicitSexualContent: false, sexualNudity: false, adultSexualAnime: false, uncertain: false, status: "approved", reason: "Hindi dub, authorization, metadata, thumbnail, and frame checks passed.", isNewHindiDub: true, createdAt: "Today · 09:20" },
  { id: "queue-salt-14", animeTitle: "Salt & Ember", seasonNumber: 1, episodeNumber: 14, episodeName: "Low tide", themes: ["dark", "drama"], sourceKind: "official_licensed", providerName: "Official Partner Feed", hindiDubbed: true, hindiSubtitles: false, authorizedForDistribution: true, framesScanned: true, thumbnailScanned: true, metadataScanned: false, explicitSexualContent: false, sexualNudity: false, adultSexualAnime: false, uncertain: true, status: "needs_review", reason: "AI scan is incomplete or uncertain. Admin review is required before publishing.", isNewHindiDub: true, createdAt: "Today · 08:05" },
  { id: "queue-fan-edit", animeTitle: "Galaxy Academy Fan Cut", seasonNumber: 1, episodeNumber: 2, episodeName: "Unofficial edit", themes: ["action"], sourceKind: "fan_made", providerName: "Unknown upload", hindiDubbed: true, hindiSubtitles: false, authorizedForDistribution: false, framesScanned: false, thumbnailScanned: false, metadataScanned: false, explicitSexualContent: false, sexualNudity: false, adultSexualAnime: false, uncertain: false, status: "rejected", reason: "Fan-made content is not accepted. Official/licensed source required.", isNewHindiDub: false, createdAt: "Yesterday · 21:11" },
];

export function getModerationQueue(): ModerationQueueItem[] {
  if (typeof window === "undefined") return demoQueue;
  try {
    const stored = window.localStorage.getItem(QUEUE_KEY);
    if (stored) return JSON.parse(stored) as ModerationQueueItem[];
  } catch {
    // Use safe fictional defaults.
  }
  return demoQueue;
}

export function saveModerationQueue(items: ModerationQueueItem[]) {
  if (typeof window !== "undefined") window.localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
}
