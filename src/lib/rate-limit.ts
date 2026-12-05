import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { UPSTASH_REDIS_REST_TOKEN, UPSTASH_REDIS_REST_URL } from 'astro:env/server';

/** Contact form limit: 3 submissions per IP every 30 minutes (sliding window). */
const ratelimit =
	UPSTASH_REDIS_REST_URL && UPSTASH_REDIS_REST_TOKEN
		? new Ratelimit({
				redis: new Redis({ url: UPSTASH_REDIS_REST_URL, token: UPSTASH_REDIS_REST_TOKEN }),
				limiter: Ratelimit.slidingWindow(3, '30 m'),
				prefix: 'ozen:contact',
			})
		: undefined;

if (!ratelimit) console.warn('Contact form: Upstash credentials missing, rate limit disabled.');

export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

/**
 * Counts one submission for `key` (the visitor's IP).
 * Fails open: if Redis is down or not configured, the submission is allowed so the form keeps working.
 */
export async function checkContactRateLimit(key: string): Promise<RateLimitResult> {
	if (!ratelimit) return { allowed: true };

	try {
		const { success, reset } = await ratelimit.limit(key);
		if (success) return { allowed: true };
		return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((reset - Date.now()) / 1000)) };
	} catch (error) {
		console.error('Contact form: rate limit check failed, allowing the request.', error);
		return { allowed: true };
	}
}
