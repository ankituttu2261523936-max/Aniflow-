import { allAnime, Anime } from "@/data/catalog";
import { ModerationStatus } from "@/data/contentPolicy";

export type ManagedAnime = Anime & {
  seasonNumber: number;
  episodeNumber: number;
  episodeName: string;
  poster?: string;
  folderKey?: string;
  videoFiles?: string[];
  moderationStatus?: ModerationStatus;
  source: "demo" | "uploaded";
};

const STORAGE_KEY = "aniflow-managed-catalog";

function asManaged(item: Anime, index: number): ManagedAnime {
  return {
    ...item,
    seasonNumber: 1,
    episodeNumber: item.episodes,
    episodeName: item.subtitle,
    poster: item.art,
    folderKey: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    videoFiles: [],
    moderationStatus: "approved",
    source: "demo",
    id: `${item.id}-${index}`,
  };
}

export function getManagedCatalog(): ManagedAnime[] {
  if (typeof window === "undefined") return allAnime.map(asManaged);
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as ManagedAnime[];
  } catch {
    // Fall back to demo data if browser storage is unavailable or malformed.
  }
  return allAnime.map(asManaged);
}

export function saveManagedCatalog(items: ManagedAnime[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function clearManagedCatalog() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, "[]");
}
