export type BuesumVisitEventRow = {
  id?: string;
  event: string;
  path?: string | null;
  sessionId?: string | null;
  visitorId?: string | null;
  payload?: unknown;
  createdAt: Date | string;
};

export type BuesumVisitSession = {
  sessionId: string;
  visitorId: string | null;
  firstSeenAt: Date;
  lastSeenAt: Date;
  durationMs: number;
  path: string;
  views: number;
  demoClicks: number;
  demoTargets: string[];
  referrer: string | null;
};

export type BuesumVisitSummary = {
  totalViews: number;
  uniqueSessions: number;
  latestVisitAt: Date | null;
  totalDurationMs: number;
  maxDurationMs: number;
  demoClicks: number;
  sessions: BuesumVisitSession[];
};

const MAX_DURATION_MS = 86_400_000;

function toValidDate(value: Date | string): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function nonEmptyString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function parseDurationMs(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return null;
  return Math.min(MAX_DURATION_MS, Math.round(value));
}

export function summarizeBuesumVisits(rows: BuesumVisitEventRow[]): BuesumVisitSummary {
  type Accumulator = {
    sessionId: string;
    visitorId: string | null;
    firstSeenAt: Date;
    lastSeenAt: Date;
    maxReportedDurationMs: number;
    viewPath: string | null;
    fallbackPath: string | null;
    views: number;
    demoClicks: number;
    demoTargets: string[];
    referrer: string | null;
  };

  const map = new Map<string, Accumulator>();

  rows.forEach((row, index) => {
    if (!row || typeof row.event !== "string" || !row.event.startsWith("buesum.")) {
      return;
    }

    const createdAt = toValidDate(row.createdAt);
    if (!createdAt) return;

    const sessionId =
      nonEmptyString(row.sessionId) ||
      nonEmptyString(row.visitorId) ||
      nonEmptyString(row.id) ||
      `anon-${index}`;

    const payload = asRecord(row.payload);
    const reportedDuration = parseDurationMs(payload?.durationMs);
    const target = nonEmptyString(payload?.target) || nonEmptyString(payload?.label);
    const referrer = nonEmptyString(payload?.referrer);
    const visitorId = nonEmptyString(row.visitorId);
    const path = nonEmptyString(row.path);

    let acc = map.get(sessionId);
    if (!acc) {
      acc = {
        sessionId,
        visitorId,
        firstSeenAt: createdAt,
        lastSeenAt: createdAt,
        maxReportedDurationMs: 0,
        viewPath: null,
        fallbackPath: path,
        views: 0,
        demoClicks: 0,
        demoTargets: [],
        referrer,
      };
      map.set(sessionId, acc);
    } else {
      if (createdAt.getTime() < acc.firstSeenAt.getTime()) {
        acc.firstSeenAt = createdAt;
      }
      if (createdAt.getTime() > acc.lastSeenAt.getTime()) {
        acc.lastSeenAt = createdAt;
      }
      if (!acc.visitorId && visitorId) {
        acc.visitorId = visitorId;
      }
      if (!acc.fallbackPath && path) {
        acc.fallbackPath = path;
      }
      if (!acc.referrer && referrer) {
        acc.referrer = referrer;
      }
    }

    if (reportedDuration !== null && reportedDuration > acc.maxReportedDurationMs) {
      acc.maxReportedDurationMs = reportedDuration;
    }

    if (row.event === "buesum.view") {
      acc.views += 1;
      if (!acc.viewPath && path) {
        acc.viewPath = path;
      }
    } else if (row.event === "buesum.demo_click") {
      acc.demoClicks += 1;
      if (target && !acc.demoTargets.includes(target)) {
        acc.demoTargets.push(target);
      }
    }
  });

  const sessions: BuesumVisitSession[] = Array.from(map.values())
    .map((acc) => {
      const spanMs = Math.max(0, acc.lastSeenAt.getTime() - acc.firstSeenAt.getTime());
      const durationMs = Math.max(acc.maxReportedDurationMs, spanMs);
      return {
        sessionId: acc.sessionId,
        visitorId: acc.visitorId,
        firstSeenAt: acc.firstSeenAt,
        lastSeenAt: acc.lastSeenAt,
        durationMs,
        path: acc.viewPath || acc.fallbackPath || "/",
        views: acc.views,
        demoClicks: acc.demoClicks,
        demoTargets: acc.demoTargets,
        referrer: acc.referrer,
      };
    })
    .sort((a, b) => {
      const lastDiff = b.lastSeenAt.getTime() - a.lastSeenAt.getTime();
      if (lastDiff !== 0) return lastDiff;
      return b.firstSeenAt.getTime() - a.firstSeenAt.getTime();
    });

  const rawViewCount = sessions.reduce((sum, s) => sum + s.views, 0);
  const totalViews = rawViewCount > 0 ? rawViewCount : sessions.length;
  const totalDurationMs = sessions.reduce((sum, s) => sum + s.durationMs, 0);
  const maxDurationMs = sessions.reduce((max, s) => Math.max(max, s.durationMs), 0);
  const demoClicks = sessions.reduce((sum, s) => sum + s.demoClicks, 0);

  return {
    totalViews,
    uniqueSessions: sessions.length,
    latestVisitAt: sessions.length > 0 ? sessions[0].lastSeenAt : null,
    totalDurationMs,
    maxDurationMs,
    demoClicks,
    sessions,
  };
}

export function formatBuesumDuration(durationMs: number | null | undefined): string {
  if (durationMs == null || !Number.isFinite(durationMs) || durationMs <= 0) {
    return "< 1 s";
  }
  if (durationMs < 1000) {
    return "< 1 s";
  }

  const totalSeconds = Math.round(durationMs / 1000);
  if (totalSeconds < 60) {
    return `${totalSeconds} s`;
  }

  const totalMinutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  if (totalMinutes < 60) {
    return remainingSeconds > 0
      ? `${totalMinutes} min ${remainingSeconds} s`
      : `${totalMinutes} min`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  return remainingMinutes > 0 ? `${hours} h ${remainingMinutes} min` : `${hours} h`;
}

export function formatBerlinDateTime(value: Date | string | null | undefined): string {
  if (!value) return "—";
  const date = toValidDate(value);
  if (!date) return "—";
  return new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

const BUESUM_ALLOWED_PROD_ORIGIN = "https://buesum.saimor.xyz";

export function resolveAllowedBuesumOrigin(
  origin: string | null,
  nodeEnv: string | undefined = process.env.NODE_ENV
): string | null {
  if (!origin) return null;
  if (origin === BUESUM_ALLOWED_PROD_ORIGIN) return origin;

  if (nodeEnv !== "production") {
    try {
      const parsed = new URL(origin);
      if (
        parsed.protocol === "http:" &&
        (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") &&
        parsed.origin === origin
      ) {
        return origin;
      }
    } catch {
      return null;
    }
  }

  return null;
}
