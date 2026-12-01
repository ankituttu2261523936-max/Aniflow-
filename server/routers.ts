import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { getAdminStats, getCatalogSnapshot } from "./catalog";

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
    validateLiveUrl: adminProcedure.input(z.object({ url: z.string().url() })).mutation(({ input }) => {
      const authorizedProvider = input.url.includes("youtube.com") || input.url.includes("youtu.be") || input.url.endsWith(".m3u8") || input.url.endsWith(".mp4");
      if (!authorizedProvider) throw new TRPCError({ code: "BAD_REQUEST", message: "Only authorized YouTube Live, HLS, or MP4 URLs are accepted." });
      return { authorized: true, provider: input.url.includes("youtube") ? "youtube" : input.url.endsWith(".m3u8") ? "hls" : "mp4" };
    }),
  }),
});

export type AppRouter = typeof appRouter;
