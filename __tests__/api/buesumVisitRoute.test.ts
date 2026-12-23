import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    websiteEvent: {
      create: mocks.create,
    },
  },
}));

import { OPTIONS, POST } from "@/app/api/buesum-visit/route";
import { resolveAllowedBuesumOrigin } from "@/lib/buesum-visits";

const PROD_ORIGIN = "https://buesum.saimor.xyz";
let ipCounter = 1;

function nextIp() {
  ipCounter += 1;
  return `198.51.100.${ipCounter}`;
}

function makeRequest(
  method: "POST" | "OPTIONS",
  options: {
    origin?: string;
    contentType?: string;
    body?: string;
    contentLength?: string;
  } = {}
) {
  const headers = new Headers();
  headers.set("x-forwarded-for", nextIp());
  if (options.origin) headers.set("origin", options.origin);
  if (options.contentType) headers.set("content-type", options.contentType);
  if (options.contentLength) headers.set("content-length", options.contentLength);

  return new NextRequest("https://saimor.world/api/buesum-visit", {
    method,
    headers,
    body: method === "POST" ? options.body : undefined,
  });
}

describe("resolveAllowedBuesumOrigin", () => {
  it("strictly allows buesum.saimor.xyz in production and localhost only outside production", () => {
    expect(resolveAllowedBuesumOrigin(PROD_ORIGIN, "production")).toBe(PROD_ORIGIN);
    expect(resolveAllowedBuesumOrigin("http://localhost:3000", "production")).toBeNull();
    expect(resolveAllowedBuesumOrigin("http://127.0.0.1:4321", "production")).toBeNull();
    expect(resolveAllowedBuesumOrigin("https://evil.example", "production")).toBeNull();

    expect(resolveAllowedBuesumOrigin("http://localhost:3000", "development")).toBe(
      "http://localhost:3000"
    );
    expect(resolveAllowedBuesumOrigin("http://127.0.0.1:8080", "test")).toBe(
      "http://127.0.0.1:8080"
    );
    expect(resolveAllowedBuesumOrigin("https://localhost:3000", "development")).toBeNull();
  });
});

describe("/api/buesum-visit", () => {
  beforeEach(() => {
    mocks.create.mockReset();
    mocks.create.mockResolvedValue({ id: "evt-1" });
  });

  it("handles OPTIONS preflight for allowed origin with exact CORS headers", () => {
    const res = OPTIONS(makeRequest("OPTIONS", { origin: PROD_ORIGIN }));

    expect(res.status).toBe(204);
    expect(res.headers.get("access-control-allow-origin")).toBe(PROD_ORIGIN);
    expect(res.headers.get("access-control-allow-methods")).toBe("POST, OPTIONS");
    expect(res.headers.get("access-control-allow-headers")).toBe("Content-Type");
    expect(res.headers.get("access-control-max-age")).toBe("86400");
    expect(res.headers.get("vary")).toBe("Origin");
  });

  it("omits Access-Control-Allow-Origin on OPTIONS for disallowed origin", () => {
    const res = OPTIONS(makeRequest("OPTIONS", { origin: "https://other.example" }));

    expect(res.status).toBe(204);
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
    expect(res.headers.get("vary")).toBe("Origin");
  });

  it("accepts POST with application/json from allowed origin and stores WebsiteEvent", async () => {
    const req = makeRequest("POST", {
      origin: PROD_ORIGIN,
      contentType: "application/json",
      body: JSON.stringify({
        kind: "demo_click",
        sessionId: "sess-123",
        visitorId: "vis-456",
        path: "/gruss",
        durationMs: 45_000,
        target: "karte-demo",
        referrer: "https://mail.example/inbox",
      }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(res.headers.get("access-control-allow-origin")).toBe(PROD_ORIGIN);
    expect(res.headers.get("vary")).toBe("Origin");
    expect(json).toEqual({ success: true, stored: true });

    expect(mocks.create).toHaveBeenCalledWith({
      data: {
        event: "buesum.demo_click",
        path: "/gruss",
        sessionId: "sess-123",
        visitorId: "vis-456",
        payload: {
          source: "buesum.saimor.xyz",
          kind: "demo_click",
          durationMs: 45_000,
          target: "karte-demo",
          referrer: "https://mail.example/inbox",
        },
      },
    });
  });

  it("accepts POST with text/plain (navigator.sendBeacon) from allowed origin", async () => {
    const req = makeRequest("POST", {
      origin: PROD_ORIGIN,
      contentType: "text/plain;charset=UTF-8",
      body: JSON.stringify({
        kind: "leave",
        sessionId: "sess-beacon",
        durationMs: 62_000,
      }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(res.headers.get("access-control-allow-origin")).toBe(PROD_ORIGIN);
    expect(json).toEqual({ success: true, stored: true });
    expect(mocks.create).toHaveBeenCalledWith({
      data: {
        event: "buesum.leave",
        path: "/",
        sessionId: "sess-beacon",
        visitorId: undefined,
        payload: {
          source: "buesum.saimor.xyz",
          kind: "leave",
          durationMs: 62_000,
        },
      },
    });
  });

  it("rejects POST from disallowed origin with 403 and no ACAO header", async () => {
    const req = makeRequest("POST", {
      origin: "https://attacker.example",
      contentType: "application/json",
      body: JSON.stringify({ kind: "view", sessionId: "sess-bad" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
    expect(res.headers.get("vary")).toBe("Origin");
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("returns 400 on invalid JSON or missing required fields", async () => {
    const badJson = await POST(
      makeRequest("POST", {
        origin: PROD_ORIGIN,
        contentType: "application/json",
        body: "{not-json",
      })
    );
    expect(badJson.status).toBe(400);

    const missingSession = await POST(
      makeRequest("POST", {
        origin: PROD_ORIGIN,
        contentType: "application/json",
        body: JSON.stringify({ kind: "view" }),
      })
    );
    expect(missingSession.status).toBe(400);

    const badKind = await POST(
      makeRequest("POST", {
        origin: PROD_ORIGIN,
        contentType: "application/json",
        body: JSON.stringify({ kind: "unknown", sessionId: "sess-1" }),
      })
    );
    expect(badKind.status).toBe(400);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("returns 413 when request body exceeds max byte limit", async () => {
    const oversized = JSON.stringify({
      kind: "view",
      sessionId: "sess-big",
      referrer: "x".repeat(5000),
    });

    const res = await POST(
      makeRequest("POST", {
        origin: PROD_ORIGIN,
        contentType: "application/json",
        body: oversized,
      })
    );

    expect(res.status).toBe(413);
    expect(res.headers.get("access-control-allow-origin")).toBe(PROD_ORIGIN);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("degrades gracefully when DB persistence fails", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    mocks.create.mockRejectedValueOnce(new Error("DB offline"));

    const res = await POST(
      makeRequest("POST", {
        origin: PROD_ORIGIN,
        contentType: "application/json",
        body: JSON.stringify({ kind: "view", sessionId: "sess-db-down" }),
      })
    );
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({ success: true, stored: false });
    warn.mockRestore();
  });
});
