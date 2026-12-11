import { TURNSTILE_SECRET_KEY } from 'astro:env/server';

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const VERIFY_TIMEOUT_MS = 5000;

export const isTurnstileEnabled = Boolean(TURNSTILE_SECRET_KEY);

if (!isTurnstileEnabled) {
	console.warn('Contact form: TURNSTILE_SECRET_KEY missing, Turnstile verification disabled.');
}

export type TurnstileResult =
	| { ok: true; skipped?: boolean; degraded?: boolean }
	| { ok: false; reason: 'missing-token' | 'invalid-token'; errorCodes?: string[] };

interface SiteverifyResponse {
	success: boolean;
	'error-codes'?: string[];
}

/**
 * Verifies a Cloudflare Turnstile token against siteverify.
 * Fails open on network/timeout errors so a Cloudflare outage never drops real leads,
 * while strictly rejecting missing or invalid tokens when configured.
 */
export async function verifyTurnstileToken(token: string, remoteIp?: string): Promise<TurnstileResult> {
	if (!TURNSTILE_SECRET_KEY) return { ok: true, skipped: true };

	const cleaned = token.trim();
	if (!cleaned) return { ok: false, reason: 'missing-token' };

	const body = new URLSearchParams({
		secret: TURNSTILE_SECRET_KEY,
		response: cleaned,
	});
	if (remoteIp && remoteIp !== 'unknown') {
		body.set('remoteip', remoteIp);
	}

	try {
		const response = await fetch(VERIFY_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body,
			signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
		});

		if (!response.ok) {
			console.error('Contact form: Turnstile siteverify returned HTTP error, allowing request.', {
				status: response.status,
			});
			return { ok: true, degraded: true };
		}

		const data = (await response.json()) as SiteverifyResponse;
		if (data.success) return { ok: true };

		return {
			ok: false,
			reason: 'invalid-token',
			errorCodes: data['error-codes'],
		};
	} catch (error) {
		console.error('Contact form: Turnstile verification failed due to network/timeout, allowing request.', error);
		return { ok: true, degraded: true };
	}
}
