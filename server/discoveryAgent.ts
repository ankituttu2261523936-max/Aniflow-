import { count, desc, eq } from "drizzle-orm";
import { agentScanLogs, agentSettings, anime, animeSources, discoveredEpisodes, episodes, seasons } from "../drizzle/schema";
import { getDb } from "./db";

export type AgentState = "active" | "paused" | "error";
export type ScanTrigger = "scheduled" | "manual";

const SCAN_INTERVAL_MS = 6 * 60 * 60 * 1000;
let running = false;
let timer: NodeJS.Timeout | undefined;

async function getSetting(key: string, fallback: string) {
  const db = await getDb();
  if (!db) return fallback;
  const rows = await db.select().from(agentSettings).where(eq(agentSettings.key, key)).limit(1);
  return rows[0]?.value ?? fallback;
}

export async function getAgentState(): Promise<AgentState> {
  return (await getSetting("agent_state", "active")) as AgentState;
}

export async function setAgentState(state: AgentState) {
  const db = await getDb();
  if (!db) return { state, persisted: false };
  await db.insert(agentSettings).values({ key: "agent_state", value: state }).onDuplicateKeyUpdate({ set: { value: state } });
  return { state, persisted: true };
}

export async function listDiscoverySources() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(animeSources);
}

export async function registerDiscoverySource(input: { providerName: string; providerKey: string; apiBaseUrl: string; authorizedFeed: boolean; enabled: boolean }) {
  const db = await getDb();
  if (!db) return { persisted: false, reason: "Database is not configured." };
  if (!input.authorizedFeed) return { persisted: false, reason: "Only an explicitly authorized API/feed can be registered." };
  const url = new URL(input.apiBaseUrl);
  if (!/^https?:$/.test(url.protocol)) return { persisted: false, reason: "Provider URL must use HTTPS or HTTP." };
  await db.insert(animeSources).values({ providerName: input.providerName.trim(), providerKey: input.providerKey.trim(), apiBaseUrl: url.toString(), authorizedFeed: true, enabled: input.enabled });
  return { persisted: true, reason: "Authorized provider configuration saved. A provider adapter is still required before discovery can import metadata or media." };
}

export async function setDiscoverySourceEnabled(providerKey: string, enabled: boolean) {
  const db = await getDb();
  if (!db) return { persisted: false, reason: "Database is not configured." };
  const result = await db.update(animeSources).set({ enabled }).where(eq(animeSources.providerKey, providerKey));
  return { persisted: true, enabled, reason: enabled ? "Provider marked enabled; scans still require a verified adapter." : "Provider disabled; scheduled scans will skip it." };
}

export async function runDiscoveryScan(trigger: ScanTrigger = "manual") {
  if (running) return { status: "skipped" as const, reason: "A discovery scan is already running." };
  if (await getAgentState() === "paused") return { status: "skipped" as const, reason: "The discovery agent is paused by an administrator." };

  running = true;
  const started = Date.now();
  const db = await getDb();
  try {
    if (!db) return { status: "skipped" as const, reason: "Database is not configured; no scan was performed." };
    const sources = await db.select().from(animeSources).where(eq(animeSources.enabled, true));
    const authorizedSources = sources.filter(source => source.authorizedFeed && source.apiBaseUrl);
    const reason = authorizedSources.length === 0
      ? "No authorized provider API/feed is configured. No scraping or invented discovery was attempted."
      : "Authorized sources are configured, but no provider adapter is enabled yet; metadata was not fabricated.";
    const report = { trigger, sourcesChecked: sources.length, authorizedSources: authorizedSources.length, newAnime: 0, newEpisodes: 0, duplicatesPrevented: 0, moderationQueued: 0, reason };
    await db.insert(agentScanLogs).values({ trigger, status: "skipped", startedAt: new Date(started), endedAt: new Date(), durationMs: Date.now() - started, sourcesChecked: sources.length, reportJson: JSON.stringify(report) });
    return { status: "skipped" as const, report };
  } catch (error) {
    if (db) await db.insert(agentScanLogs).values({ trigger, status: "failed", startedAt: new Date(started), endedAt: new Date(), durationMs: Date.now() - started, errorMessage: error instanceof Error ? error.message : "Unknown discovery error" });
    await setAgentState("error");
    return { status: "failed" as const, reason: error instanceof Error ? error.message : "Unknown discovery error" };
  } finally {
    running = false;
  }
}

export async function getAgentDashboard() {
  const db = await getDb();
  const state = await getAgentState();
  if (!db) return { state, configuredSources: 0, lastScan: null, nextScanAt: null, totals: { anime: 0, seasons: 0, episodes: 0, hindiEpisodes: 0, duplicates: 0, queued: 0 } };
  const sources = await db.select().from(animeSources);
  const logs = await db.select().from(agentScanLogs).orderBy(desc(agentScanLogs.startedAt)).limit(1);
  const lastScan = logs[0] ?? null;
  const [animeCount, seasonCount, episodeCount, hindiCount] = await Promise.all([
    db.select({ value: count() }).from(anime),
    db.select({ value: count() }).from(seasons),
    db.select({ value: count() }).from(episodes),
    db.select({ value: count() }).from(discoveredEpisodes).where(eq(discoveredEpisodes.hindiAudioStatus, "hindi_verified")),
  ]);
  return { state, configuredSources: sources.filter(source => source.enabled && source.authorizedFeed && source.apiBaseUrl).length, lastScan, nextScanAt: lastScan?.startedAt ? new Date(new Date(lastScan.startedAt).getTime() + SCAN_INTERVAL_MS) : null, totals: { anime: animeCount[0]?.value ?? 0, seasons: seasonCount[0]?.value ?? 0, episodes: episodeCount[0]?.value ?? 0, hindiEpisodes: hindiCount[0]?.value ?? 0, duplicates: lastScan?.duplicateRecords ?? 0, queued: lastScan?.moderationQueued ?? 0 } };
}

export function startDiscoveryScheduler() {
  if (timer) return;
  timer = setInterval(() => { void runDiscoveryScan("scheduled"); }, SCAN_INTERVAL_MS);
  timer.unref();
  console.log("[DiscoveryAgent] Scheduler registered for every 6 hours; provider adapters remain disabled until an authorized feed is configured.");
}
