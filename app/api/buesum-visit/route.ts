import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIP, rateLimit } from "@/lib/rate-limit";
import { resolveAllowedBuesumOrigin } from "@/lib/buesum-visits";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 4 * 1024;

const buesumVisitLimiter = rateLimit({
  interval: 60 * 1000,
  limit: 120,
});

const optionalTrimmedString = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined));

const BuesumVisitBody = z.object({
  kind: z.enum(["view", "ping", "leave", "demo_click"]).default("view"),
  sessionId: z.string().trim().min(1).max(120),
  visitorId: optionalTrimmedString(120),
  path: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : "/")),
  durationMs: z.number().int().min(0).max(86_400_000).optional(),
  target: optionalTrimmedString(160),
  label: optionalTrimmedString(160),
  referrer: optionalTrimmedString(500),
});

function buildCorsHeaders(origin: string | null, preflight = false): Headers {
  const headers = new Headers();
  headers.set("Vary", "Origin");
  headers.set("Cache-Control", "no-store");

  const allowedOrigin = resolveAllowedBuesumOrigin(origin);
  if (allowedOrigin) {
    headers.set("Access-Control-Allow-Origin", allowedOrigin);
  }

  if (preflight) {
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
  }

  return headers;
}

function isSupportedContentType(contentType: string | null): boolean {
  if (!contentType) return true;
  const mediaType = contentType.split(";")[0]?.trim().toLowerCase() || "";
  return mediaType === "" || mediaType === "application/json" || mediaType === "text/plain";
}

export function OPTIONS(request: NextRequest) {
  const headers = buildCorsHeaders(request.headers.get("origin"), true);
  return new NextResponse(null, { status: 204, headers });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const headers = buildCorsHeaders(origin, false);

  try {
    if (origin && !resolveAllowedBuesumOrigin(origin)) {
      return NextResponse.json(
        { success: false, error: "origin_not_allowed" },
        { status: 403, headers }
      );
    }

    const rl = await buesumVisitLimiter.check(
      request,
      `buesum-visit:${getClientIP(request)}`
    );
    if (!rl.success) {
      return NextResponse.json(
        { success: false, error: "rate_limited" },
        { status: 429, headers }
      );
    }

    if (!isSupportedContentType(request.headers.get("content-type"))) {
      return NextResponse.json(
        { success: false, error: "unsupported_content_type" },
        { status: 415, headers }
      );
    }

    const declaredLength = Number(request.headers.get("content-length") || "0");
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "too_large" },
        { status: 413, headers }
      );
    }

    const raw = await request.text().catch(() => "");
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: "too_large" },
        { status: 413, headers }
      );
    }

    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { success: false, error: "invalid_json" },
        { status: 400, headers }
      );
    }

    const parsed = BuesumVisitBody.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "invalid_payload" },
        { status: 400, headers }
      );
    }

    const data = parsed.data;
    const resolvedTarget = data.target ?? data.label;

    if (!prisma.websiteEvent?.create) {
      return NextResponse.json({ success: true, stored: false }, { status: 200, headers });
    }

    try {
      await prisma.websiteEvent.create({
        data: {
          event: `buesum.${data.kind}`,
          path: data.path,
          sessionId: data.sessionId,
          visitorId: data.visitorId,
          payload: {
            source: "buesum.saimor.xyz",
            kind: data.kind,
            ...(data.durationMs !== undefined ? { durationMs: data.durationMs } : {}),
            ...(resolvedTarget ? { target: resolvedTarget } : {}),
            ...(data.referrer ? { referrer: data.referrer } : {}),
          },
        },
      });
    } catch (persistError) {
      console.warn("buesum-visit persistence unavailable", persistError);
      return NextResponse.json({ success: true, stored: false }, { status: 200, headers });
    }

    return NextResponse.json({ success: true, stored: true }, { status: 200, headers });
  } catch (error) {
    console.warn("buesum-visit error", error);
    return NextResponse.json({ success: false, error: "bad_request" }, { status: 400, headers });
  }
}
