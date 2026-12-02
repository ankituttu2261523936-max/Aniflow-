import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, index, uniqueIndex } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"), email: varchar("email", { length: 320 }), loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(), lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const anime = mysqlTable("anime", {
  id: int("id").autoincrement().primaryKey(), slug: varchar("slug", { length: 140 }).notNull().unique(), title: varchar("title", { length: 180 }).notNull(), synopsis: text("synopsis"), genre: varchar("genre", { length: 80 }), year: int("year"), rating: varchar("rating", { length: 12 }), posterUrl: text("posterUrl"), bannerUrl: text("bannerUrl"), isHindiDubbed: boolean("isHindiDubbed").default(false).notNull(), isPublished: boolean("isPublished").default(false).notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const seasons = mysqlTable("seasons", {
  id: int("id").autoincrement().primaryKey(), animeId: int("animeId").notNull(), seasonNumber: int("seasonNumber").notNull(), title: varchar("title", { length: 160 }), episodeCount: int("episodeCount").default(0).notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const episodes = mysqlTable("episodes", {
  id: int("id").autoincrement().primaryKey(), seasonId: int("seasonId").notNull(), episodeNumber: int("episodeNumber").notNull(), title: varchar("title", { length: 180 }).notNull(), description: text("description"), durationSeconds: int("durationSeconds"), mp4Url: text("mp4Url"), hlsUrl: text("hlsUrl"), subtitleUrl: text("subtitleUrl"), audioTracksJson: text("audioTracksJson"), downloadAllowed: boolean("downloadAllowed").default(false).notNull(), scheduledAt: timestamp("scheduledAt"), publishedAt: timestamp("publishedAt"), createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const banners = mysqlTable("banners", {
  id: int("id").autoincrement().primaryKey(), animeId: int("animeId"), headline: varchar("headline", { length: 180 }), imageUrl: text("imageUrl").notNull(), ctaLabel: varchar("ctaLabel", { length: 80 }), sortOrder: int("sortOrder").default(0).notNull(), isActive: boolean("isActive").default(true).notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const liveStreams = mysqlTable("live_streams", {
  id: int("id").autoincrement().primaryKey(), title: varchar("title", { length: 180 }).notNull(), description: text("description"), streamUrl: text("streamUrl"), embedProvider: varchar("embedProvider", { length: 32 }), status: mysqlEnum("status", ["scheduled", "live", "ended"]).default("scheduled").notNull(), startsAt: timestamp("startsAt"), endsAt: timestamp("endsAt"), isAuthorized: boolean("isAuthorized").default(false).notNull(), viewerCount: int("viewerCount").default(0).notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const analyticsEvents = mysqlTable("analytics_events", {
  id: int("id").autoincrement().primaryKey(), eventType: varchar("eventType", { length: 64 }).notNull(), userId: int("userId"), animeId: int("animeId"), episodeId: int("episodeId"), metadataJson: text("metadataJson"), createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const animeSources = mysqlTable("anime_sources", {
  id: int("id").autoincrement().primaryKey(), providerName: varchar("providerName", { length: 120 }).notNull(), providerKey: varchar("providerKey", { length: 120 }).notNull().unique(), apiBaseUrl: text("apiBaseUrl"), enabled: boolean("enabled").default(false).notNull(), authorizedFeed: boolean("authorizedFeed").default(false).notNull(), lastCheckedAt: timestamp("lastCheckedAt"), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const animeCollections = mysqlTable("anime_collections", {
  id: int("id").autoincrement().primaryKey(), animeId: int("animeId").notNull().unique(), officialSourceId: int("officialSourceId"), expectedEpisodeCount: int("expectedEpisodeCount").default(0).notNull(), verifiedHindiEpisodeCount: int("verifiedHindiEpisodeCount").default(0).notNull(), collectionStatus: mysqlEnum("collectionStatus", ["complete", "incomplete", "hindi_pending", "license_pending"]).default("license_pending").notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const discoveredAnime = mysqlTable("discovered_anime", {
  id: int("id").autoincrement().primaryKey(), sourceId: int("sourceId").notNull(), externalId: varchar("externalId", { length: 180 }).notNull(), normalizedTitle: varchar("normalizedTitle", { length: 180 }).notNull(), title: varchar("title", { length: 180 }).notNull(), metadataJson: text("metadataJson"), linkedAnimeId: int("linkedAnimeId"), discoveryStatus: mysqlEnum("discoveryStatus", ["new", "matched", "blocked", "processed"]).default("new").notNull(), discoveredAt: timestamp("discoveredAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => ({ sourceExternalUnique: uniqueIndex("discovered_anime_source_external").on(table.sourceId, table.externalId), normalizedTitleIndex: index("discovered_anime_normalized_title").on(table.normalizedTitle) }));

export const discoveredEpisodes = mysqlTable("discovered_episodes", {
  id: int("id").autoincrement().primaryKey(), sourceId: int("sourceId").notNull(), externalId: varchar("externalId", { length: 180 }).notNull(), discoveredAnimeId: int("discoveredAnimeId"), linkedEpisodeId: int("linkedEpisodeId"), seasonNumber: int("seasonNumber").notNull(), episodeNumber: int("episodeNumber").notNull(), title: varchar("title", { length: 180 }).notNull(), hindiAudioStatus: mysqlEnum("hindiAudioStatus", ["hindi_verified", "hindi_verification_required", "hindi_unavailable", "hindi_rejected"]).default("hindi_verification_required").notNull(), importStatus: mysqlEnum("importStatus", ["not_requested", "queued", "in_progress", "imported", "failed", "blocked"]).default("not_requested").notNull(), discoveredAt: timestamp("discoveredAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => ({ sourceExternalUnique: uniqueIndex("discovered_episode_source_external").on(table.sourceId, table.externalId), episodeKeyIndex: index("discovered_episode_key").on(table.discoveredAnimeId, table.seasonNumber, table.episodeNumber) }));

export const licenseVerifications = mysqlTable("license_verifications", {
  id: int("id").autoincrement().primaryKey(), animeId: int("animeId"), episodeId: int("episodeId"), sourceId: int("sourceId").notNull(), status: mysqlEnum("status", ["license_verified", "license_verification_required", "license_rejected", "license_expired"]).default("license_verification_required").notNull(), evidenceUrl: text("evidenceUrl"), ownerName: varchar("ownerName", { length: 180 }), territoriesJson: text("territoriesJson"), restrictionsJson: text("restrictionsJson"), expiresAt: timestamp("expiresAt"), verifiedAt: timestamp("verifiedAt"), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const mediaImportJobs = mysqlTable("media_import_jobs", {
  id: int("id").autoincrement().primaryKey(), sourceId: int("sourceId").notNull(), episodeId: int("episodeId"), discoveredEpisodeId: int("discoveredEpisodeId"), authorizedMediaUrl: text("authorizedMediaUrl"), status: mysqlEnum("status", ["queued", "in_progress", "imported", "failed", "blocked"]).default("queued").notNull(), attempts: int("attempts").default(0).notNull(), lastError: text("lastError"), startedAt: timestamp("startedAt"), completedAt: timestamp("completedAt"), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const agentScanLogs = mysqlTable("agent_scan_logs", {
  id: int("id").autoincrement().primaryKey(), trigger: mysqlEnum("trigger", ["scheduled", "manual"]).notNull(), status: mysqlEnum("status", ["running", "completed", "failed", "skipped"]).notNull(), startedAt: timestamp("startedAt").defaultNow().notNull(), endedAt: timestamp("endedAt"), durationMs: int("durationMs"), sourcesChecked: int("sourcesChecked").default(0).notNull(), newAnime: int("newAnime").default(0).notNull(), updatedAnime: int("updatedAnime").default(0).notNull(), newEpisodes: int("newEpisodes").default(0).notNull(), duplicateRecords: int("duplicateRecords").default(0).notNull(), moderationQueued: int("moderationQueued").default(0).notNull(), reportJson: text("reportJson"), errorMessage: text("errorMessage"), createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const moderationRecords = mysqlTable("moderation_records", {
  id: int("id").autoincrement().primaryKey(), animeId: int("animeId"), episodeId: int("episodeId"), discoveredEpisodeId: int("discoveredEpisodeId"), licenseStatus: varchar("licenseStatus", { length: 48 }).notNull(), hindiStatus: varchar("hindiStatus", { length: 48 }).notNull(), sourceAuthorized: boolean("sourceAuthorized").default(false).notNull(), metadataValid: boolean("metadataValid").default(false).notNull(), mediaAvailable: boolean("mediaAvailable").default(false).notNull(), moderationStatus: mysqlEnum("moderationStatus", ["needs_review", "approved", "rejected", "published"]).default("needs_review").notNull(), reason: text("reason"), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const agentSettings = mysqlTable("agent_settings", {
  id: int("id").autoincrement().primaryKey(), key: varchar("key", { length: 64 }).notNull().unique(), value: text("value").notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Anime = typeof anime.$inferSelect;
export type Season = typeof seasons.$inferSelect;
export type Episode = typeof episodes.$inferSelect;
export type Banner = typeof banners.$inferSelect;
export type LiveStream = typeof liveStreams.$inferSelect;
export type AgentScanLog = typeof agentScanLogs.$inferSelect;
export type AnimeSource = typeof animeSources.$inferSelect;
