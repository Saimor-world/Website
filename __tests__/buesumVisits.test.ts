import { describe, expect, it } from "vitest";
import {
  formatBerlinDateTime,
  formatBuesumDuration,
  summarizeBuesumVisits,
} from "@/lib/buesum-visits";

describe("summarizeBuesumVisits", () => {
  it("returns an empty summary when no events are present", () => {
    const summary = summarizeBuesumVisits([]);
    expect(summary).toEqual({
      totalViews: 0,
      uniqueSessions: 0,
      latestVisitAt: null,
      totalDurationMs: 0,
      maxDurationMs: 0,
      demoClicks: 0,
      sessions: [],
    });
  });

  it("ignores non-buesum events and aggregates multiple sessions newest-first", () => {
    const summary = summarizeBuesumVisits([
      {
        id: "e-other",
        event: "cta.click",
        sessionId: "other-1",
        path: "/",
        createdAt: "2026-12-23T14:00:00.000Z",
      },
      // Older session: uses timestamp span (90s) since reported duration is smaller (30s)
      {
        id: "e-1",
        event: "buesum.view",
        sessionId: "sess-old",
        visitorId: "vis-diana",
        path: "/",
        payload: { source: "buesum.saimor.xyz", kind: "view", referrer: "https://mail.example" },
        createdAt: "2026-12-23T10:00:00.000Z",
      },
      {
        id: "e-2",
        event: "buesum.leave",
        sessionId: "sess-old",
        visitorId: "vis-diana",
        path: "/",
        payload: { source: "buesum.saimor.xyz", kind: "leave", durationMs: 30_000 },
        createdAt: "2026-12-23T10:01:30.000Z",
      },
      // Newer session: uses reported durationMs (195_000ms > 15s span) and has 2 demo clicks
      {
        id: "e-3",
        event: "buesum.view",
        sessionId: "sess-new",
        visitorId: "vis-diana",
        path: "/karte",
        payload: { source: "buesum.saimor.xyz", kind: "view" },
        createdAt: "2026-12-23T15:00:00.000Z",
      },
      {
        id: "e-4",
        event: "buesum.demo_click",
        sessionId: "sess-new",
        path: "/karte",
        payload: { source: "buesum.saimor.xyz", kind: "demo_click", target: "erste-14-tage" },
        createdAt: "2026-12-23T15:00:10.000Z",
      },
      {
        id: "e-5",
        event: "buesum.demo_click",
        sessionId: "sess-new",
        path: "/karte",
        payload: { source: "buesum.saimor.xyz", kind: "demo_click", label: "demo-oeffnen" },
        createdAt: "2026-12-23T15:00:12.000Z",
      },
      {
        id: "e-6",
        event: "buesum.leave",
        sessionId: "sess-new",
        path: "/karte",
        payload: { source: "buesum.saimor.xyz", kind: "leave", durationMs: 195_000 },
        createdAt: "2026-12-23T15:00:15.000Z",
      },
    ]);

    expect(summary.totalViews).toBe(2);
    expect(summary.uniqueSessions).toBe(2);
    expect(summary.latestVisitAt?.toISOString()).toBe("2026-12-23T15:00:15.000Z");
    expect(summary.maxDurationMs).toBe(195_000);
    expect(summary.totalDurationMs).toBe(285_000);
    expect(summary.demoClicks).toBe(2);

    expect(summary.sessions.map((s) => s.sessionId)).toEqual(["sess-new", "sess-old"]);

    const [newest, oldest] = summary.sessions;
    expect(newest.path).toBe("/karte");
    expect(newest.durationMs).toBe(195_000);
    expect(newest.demoClicks).toBe(2);
    expect(newest.demoTargets).toEqual(["erste-14-tage", "demo-oeffnen"]);

    expect(oldest.durationMs).toBe(90_000);
    expect(oldest.referrer).toBe("https://mail.example");
    expect(oldest.demoClicks).toBe(0);
  });

  it("falls back to session count for totalViews when only ping/leave events were recorded", () => {
    const summary = summarizeBuesumVisits([
      {
        id: "e-p1",
        event: "buesum.ping",
        sessionId: "sess-ping-only",
        path: "/",
        payload: { durationMs: 12_000 },
        createdAt: "2026-12-23T16:00:00.000Z",
      },
    ]);

    expect(summary.uniqueSessions).toBe(1);
    expect(summary.totalViews).toBe(1);
    expect(summary.sessions[0].durationMs).toBe(12_000);
  });
});

describe("formatBuesumDuration", () => {
  it("formats durations cleanly in German", () => {
    expect(formatBuesumDuration(0)).toBe("< 1 s");
    expect(formatBuesumDuration(850)).toBe("< 1 s");
    expect(formatBuesumDuration(42_000)).toBe("42 s");
    expect(formatBuesumDuration(120_000)).toBe("2 min");
    expect(formatBuesumDuration(195_000)).toBe("3 min 15 s");
    expect(formatBuesumDuration(3_900_000)).toBe("1 h 5 min");
  });
});

describe("formatBerlinDateTime", () => {
  it("formats UTC dates in Europe/Berlin timezone", () => {
    // 2026-12-23 is CET (UTC+1)
    const formatted = formatBerlinDateTime("2026-12-23T15:05:00.000Z");
    expect(formatted).toContain("23.12.2026");
    expect(formatted).toContain("16:05");
    expect(formatBerlinDateTime(null)).toBe("—");
  });
});
