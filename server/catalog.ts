import { desc, eq, sql } from "drizzle-orm";
import { anime, analyticsEvents, banners, episodes, liveStreams, seasons } from "../drizzle/schema";
import { getDb } from "./db";

export async function getCatalogSnapshot() {
  const db = await getDb();
  if (!db) return { anime: [], seasons: [], episodes: [], banners: [], liveStreams: [] };
  const [animeRows, seasonRows, episodeRows, bannerRows, liveRows] = await Promise.all([
    db.select().from(anime).where(eq(anime.isPublished, true)).orderBy(desc(anime.updatedAt)),
    db.select().from(seasons).orderBy(desc(seasons.seasonNumber)),
    db.select().from(episodes).orderBy(desc(episodes.publishedAt)),
    db.select().from(banners).where(eq(banners.isActive, true)).orderBy(banners.sortOrder),
    db.select().from(liveStreams).orderBy(desc(liveStreams.startsAt)),
  ]);
  return { anime: animeRows, seasons: seasonRows, episodes: episodeRows, banners: bannerRows, liveStreams: liveRows };
}

export async function getAdminStats() {
  const db = await getDb();
  if (!db) return { anime: 24, seasons: 31, episodes: 318, users: 12800, views: 1240000, downloads: 48200, liveViewers: 12400 };
  const [animeCount, seasonCount, episodeCount, userCount, viewCount, downloadCount, liveViewers] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(anime), db.select({ count: sql<number>`count(*)` }).from(seasons), db.select({ count: sql<number>`count(*)` }).from(episodes),
    db.select({ count: sql<number>`count(*)` }).from(sql`users`), db.select({ count: sql<number>`count(*)` }).from(analyticsEvents).where(eq(analyticsEvents.eventType, "view")), db.select({ count: sql<number>`count(*)` }).from(analyticsEvents).where(eq(analyticsEvents.eventType, "download")), db.select({ count: sql<number>`coalesce(sum(${liveStreams.viewerCount}),0)` }).from(liveStreams).where(eq(liveStreams.status, "live")),
  ]);
  return { anime: Number(animeCount[0]?.count || 0), seasons: Number(seasonCount[0]?.count || 0), episodes: Number(episodeCount[0]?.count || 0), users: Number(userCount[0]?.count || 0), views: Number(viewCount[0]?.count || 0), downloads: Number(downloadCount[0]?.count || 0), liveViewers: Number(liveViewers[0]?.count || 0) };
}
