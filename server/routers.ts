import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { getAdminStats, getCatalogSnapshot } from "./catalog";
import { evaluatePublishingPolicy } from "./contentPolicy";
import { getAgentDashboard, getAgentState, listDiscoverySources, registerDiscoverySource, runDiscoveryScan, setAgentState, setDiscoverySourceEnabled } from "./discoveryAgent";

const policyInput = z.object({
  sourceKind: z.enum(["official_licensed", "fan_made", "unknown"]),
  hindiDubbed: z.boolean(), hindiSubtitles: z.boolean(), framesScanned: z.boolean(), thumbnailScanned: z.boolean(), metadataScanned: z.boolean(), authorizedForDistribution: z.boolean(), explicitSexualContent: z.boolean(), sexualNudity: z.boolean(), adultSexualAnime: z.boolean(), uncertain: z.boolean(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => { const cookieOptions = getSessionCookieOptions(ctx.req); ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 }); return { success: true } as const; }),
  }),
  catalog: router({
    snapshot: publicProcedure.query(() => getCatalogSnapshot()),
  }),
  admin: router({
    stats: adminProcedure.query(() => getAdminStats()),
    agentDashboard: adminProcedure.query(() => getAgentDashboard()),
    discoverySources: adminProcedure.query(() => listDiscoverySources()),
    registerDiscoverySource: adminProcedure.input(z.object({ providerName: z.string().min(2).max(120), providerKey: z.string().min(2).max(120), apiBaseUrl: z.string().url(), authorizedFeed: z.literal(true), enabled: z.boolean() })).mutation(({ input }) => registerDiscoverySource(input)),
    setDiscoverySourceEnabled: adminProcedure.input(z.object({ providerKey: z.string().min(2), enabled: z.boolean() })).mutation(({ input }) => setDiscoverySourceEnabled(input.providerKey, input.enabled)),
    runDiscoveryScan: adminProcedure.mutation(() => runDiscoveryScan("manual")),
    pauseDiscoveryAgent: adminProcedure.mutation(() => setAgentState("paused")),
    resumeDiscoveryAgent: adminProcedure.mutation(async () => { await setAgentState("active"); return { state: await getAgentState() }; }),
    validateLiveUrl: adminProcedure.input(z.object({ url: z.string().url() })).mutation(({ input }) => {
      const authorizedProvider = input.url.includes("youtube.com") || input.url.includes("youtu.be") || input.url.endsWith(".m3u8") || input.url.endsWith(".mp4");
      if (!authorizedProvider) throw new TRPCError({ code: "BAD_REQUEST", message: "Only authorized YouTube Live, HLS, or MP4 URLs are accepted." });
      return { authorized: true, provider: input.url.includes("youtube") ? "youtube" : input.url.endsWith(".m3u8") ? "hls" : "mp4" };
    }),
    evaluatePublishingPolicy: adminProcedure.input(policyInput).mutation(({ input }) => evaluatePublishingPolicy(input)),
  }),
});

export type AppRouter = typeof appRouter;
