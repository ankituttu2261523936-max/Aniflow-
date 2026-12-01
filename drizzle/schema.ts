import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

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

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Anime = typeof anime.$inferSelect;
export type Season = typeof seasons.$inferSelect;
export type Episode = typeof episodes.$inferSelect;
export type Banner = typeof banners.$inferSelect;
export type LiveStream = typeof liveStreams.$inferSelect;
