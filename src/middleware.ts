// src/middleware.ts
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let ratelimit: Ratelimit | null = null;
let redisAvailable = false;

function initRateLimiter() {
  if (ratelimit) return ratelimit;
  if (!process.env.REDIS_URL || !process.env.REDIS_TOKEN) {
    console.warn("Upstash env missing: REDIS_URL or REDIS_TOKEN not set. Falling back to in-memory limiter for dev.");
    redisAvailable = false;
    return null;
  }
  try {
    const redis = new Redis({
      url: process.env.REDIS_URL,
      token: process.env.REDIS_TOKEN,
    });

    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(2, "7 d"),
    });

    redisAvailable = true;
    console.log("Upstash Redis configured for middleware.");
    return ratelimit;
  } catch (e) {
    console.error("Failed to init Upstash Redis in middleware:", e);
    redisAvailable = false;
    return null;
  }
}

// dev fallback
const memoryMap = new Map<string, { count: number; ts: number }>();
function fallbackLimit(ip: string) {
  const key = ip;
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const entry = memoryMap.get(key);
  if (!entry || now - entry.ts > weekMs) {
    memoryMap.set(key, { count: 1, ts: now });
    return { success: true, count: 1, allowed: true };
  }
  const count = entry.count + 1;
  entry.count = count;
  memoryMap.set(key, entry);
  const allowed = count <= 2;
  return { success: allowed, count, allowed };
}

export default async function middleware(
  request: NextRequest,
  event: NextFetchEvent
): Promise<Response | undefined> {
  const ip = request.ip ?? "127.0.0.1";
  const rl = initRateLimiter();

  // If no Upstash configured, fallback
  if (!rl) {
    const res = fallbackLimit(ip);
    console.log("ARE WE REDIS-IN? (fallback) ip=", ip, "count=", res.count, "allowed=", res.allowed);
    return res.allowed ? NextResponse.next() : new NextResponse("Too many requests - dev rate limit", { status: 429 });
  }

  try {
    const result = await rl.limit(ip);
    console.log("ARE WE REDIS-IN? ip=", ip, "rawResult=", result);
    const { success } = result;
    return success ? NextResponse.next() : new NextResponse("Too many requests - Upstash rate limit", { status: 429 });
  } catch (err) {
    console.error("Upstash ratelimit error:", err);
    const res = fallbackLimit(ip);
    console.log("ARE WE REDIS-IN? fallback after error ip=", ip, "count=", res.count, "allowed=", res.allowed);
    return res.allowed ? NextResponse.next() : new NextResponse("Too many requests - fallback", { status: 429 });
  }
}

export const config = {
  matcher: "/api/upload",
};
