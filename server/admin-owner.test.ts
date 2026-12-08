import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type User = NonNullable<TrpcContext["user"]>;

function contextFor(user: User | null): TrpcContext {
  return {
    user,
    req: { headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

const owner = {
  id: 1,
  openId: "owner-open-id",
  email: "owner@example.com",
  name: "AniFlow Owner",
  loginMethod: "manus",
  role: "user",
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
} satisfies User;

const otherAdmin = {
  ...owner,
  id: 2,
  openId: "other-open-id",
  email: "other@example.com",
  name: "Other Admin",
  role: "admin",
} satisfies User;

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("owner-only admin access", () => {
  it("allows the configured owner even when the stored role is stale", async () => {
    vi.stubEnv("OWNER_OPEN_ID", owner.openId);
    const result = await appRouter.createCaller(contextFor(owner)).admin.access();
    expect(result).toEqual({ name: owner.name, email: owner.email });
  });

  it("rejects another user even if that user has a legacy admin role", async () => {
    vi.stubEnv("OWNER_OPEN_ID", owner.openId);
    await expect(appRouter.createCaller(contextFor(otherAdmin)).admin.access()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("fails closed when the owner identifier is not configured", async () => {
    vi.stubEnv("OWNER_OPEN_ID", "");
    await expect(appRouter.createCaller(contextFor(owner)).admin.access()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
