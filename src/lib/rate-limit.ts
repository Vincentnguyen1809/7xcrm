import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

let ratelimit: Ratelimit | null = null;

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN
  });
  ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, '10 s')
  });
}

const memoryHits = new Map<string, { count: number; timestamp: number }>();

async function memoryCheck(identifier: string, limit = 5, interval = 10_000) {
  const now = Date.now();
  const bucket = memoryHits.get(identifier);
  if (!bucket || now - bucket.timestamp > interval) {
    memoryHits.set(identifier, { count: 1, timestamp: now });
    return { success: true };
  }
  if (bucket.count >= limit) {
    return { success: false };
  }
  bucket.count += 1;
  memoryHits.set(identifier, bucket);
  return { success: true };
}

export async function limit(identifier: string) {
  if (ratelimit) {
    const { success } = await ratelimit.limit(identifier);
    return success;
  }
  const { success } = await memoryCheck(identifier);
  return success;
}
