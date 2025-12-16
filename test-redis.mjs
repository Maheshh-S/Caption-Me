// test-redis.mjs
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const url = process.env.REDIS_URL;
const token = process.env.REDIS_TOKEN;

if (!url || !token) {
  console.error("MISSING ENV — set REDIS_URL and REDIS_TOKEN inline when running");
  process.exit(1);
}

const redis = new Redis({ url, token });
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(2, "7 d"),
});

async function run() {
  try {
    console.log("Testing Upstash Redis connection...");
    const res1 = await ratelimit.limit("test-ip-1");
    console.log("Result 1:", res1);
    const res2 = await ratelimit.limit("test-ip-1");
    console.log("Result 2:", res2);
    const res3 = await ratelimit.limit("test-ip-1");
    console.log("Result 3:", res3);
  } catch (err) {
    console.error("ERROR:", err);
  } finally {
    process.exit(0);
  }
}

run();
