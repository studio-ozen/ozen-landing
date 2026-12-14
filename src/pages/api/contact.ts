import type { APIRoute } from 'astro';
import { CONTACT_FROM, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';
import { EMAIL } from '../../data/site';
import { DEFAULT_LOCALE, getTranslations, parseProjectType, resolveLocale, type Locale } from '../../i18n';
import { evaluateContactSubmission, formatSpamReasons, isBotEmail } from '../../lib/bot-filter';
import {
	confirmationEmailText,
	contactEmailText,
	renderConfirmationEmail,
	renderContactEmail,
	type ContactEmailData,
} from '../../lib/contact-email';
import { checkContactRateLimit } from '../../lib/rate-limit';
import { verifyTurnstileToken } from '../../lib/turnstile';

export const prerender = false;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: Record<string, unknown>, status: number, headers: Record<string, string> = {}) =>
	new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

/** Visitor IP. Astro reads it from the adapter (x-forwarded-for on Vercel); the header is a fallback. */
function getClientIp(request: Request, clientAddress: () => string): string {
	try {
		return clientAddress();
	} catch {
		return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
	}
}

const field = (data: FormData, name: string, max: number) => String(data.get(name) ?? '').trim().slice(0, max);

function parseElapsedMs(data: FormData): number | null {
	const raw = data.get('_elapsed');
	if (raw === null) return null;
	const parsed = Number(String(raw).trim());
	if (!Number.isFinite(parsed) || parsed < 0) return null;
	return parsed;
}

export const POST = (async (context) => {
	const { request } = context;
	let data: FormData;
	try {
		data = await request.formData();
	} catch {
		return json({ error: getTranslations(DEFAULT_LOCALE).api.invalidFormat }, 400);
	}

	const locale: Locale = resolveLocale(field(data, 'locale', 10) || undefined);
	const t = getTranslations(locale);

	// Honeypot: real visitors never see or fill these fields (accepts legacy `empresa` and new `website`).
	if (field(data, 'empresa', 200) || field(data, 'website', 200)) {
		console.info('Contact form: honeypot triggered.');
		return json({ ok: true }, 200);
	}

	const name = field(data, 'nombre', 120);
	const email = field(data, 'email', 200);
	const projectTypeKey = parseProjectType(field(data, 'tipo', 40));
	const message = field(data, 'mensaje', 5000);

	if (!name || !EMAIL_PATTERN.test(email) || !message || !projectTypeKey) {
		return json({ error: t.api.validationError }, 400);
	}

	// Team inbox receives the Spanish project type; visitor confirmation uses their locale.
	const teamTypeLabel = getTranslations(DEFAULT_LOCALE).contact.form.projectTypes[projectTypeKey];
	const visitorTypeLabel = t.contact.form.projectTypes[projectTypeKey];

	// Silent drop for known bot/spam emails so bots think the submission succeeded.
	if (isBotEmail(email)) {
		console.info('Contact form: filtered bot email.', { email });
		return json({ ok: true }, 200);
	}

	const clientIp = getClientIp(request, () => context.clientAddress);

	// Anti-bot challenge (Cloudflare Turnstile). Returns 400 on failure so real humans can retry.
	const turnstileToken = field(data, 'cf-turnstile-response', 2048);
	const turnstile = await verifyTurnstileToken(turnstileToken, clientIp);
	if (!turnstile.ok) {
		console.info('Contact form: Turnstile rejected submission.', {
			reason: turnstile.reason,
			errorCodes: turnstile.errorCodes,
		});
		return json({ error: t.api.turnstileError }, 400);
	}

	// Checked after validation so a mistyped form doesn't use up attempts.
	const limit = await checkContactRateLimit(clientIp);
	if (!limit.allowed) {
		const minutes = Math.ceil(limit.retryAfterSeconds / 60);
		return json({ error: t.api.rateLimitError(minutes) }, 429, {
			'Retry-After': String(limit.retryAfterSeconds),
		});
	}

	// Multi-signal content & timing scoring: high-confidence spam is silently dropped;
	// borderline messages are quarantined with [Posible spam] and skip the confirmation email.
	const evaluation = evaluateContactSubmission({
		name,
		email,
		message,
		elapsedMs: parseElapsedMs(data),
	});

	if (evaluation.verdict === 'drop') {
		console.info('Contact form: dropped high-confidence spam.', {
			email,
			score: evaluation.score,
			reasons: evaluation.reasons,
		});
		return json({ ok: true }, 200);
	}

	const isQuarantined = evaluation.verdict === 'quarantine';
	if (isQuarantined) {
		console.info('Contact form: quarantined suspicious submission.', {
			email,
			score: evaluation.score,
			reasons: evaluation.reasons,
		});
	}

	const sendError = { error: t.api.sendError };

	if (!RESEND_API_KEY) {
		console.error('Contact form: RESEND_API_KEY is not set.');
		return json(sendError, 500);
	}

	const teamEmailData: ContactEmailData = {
		name,
		email,
		type: teamTypeLabel,
		message,
		spamReasons: isQuarantined ? formatSpamReasons(evaluation.reasons) : undefined,
	};
	const resend = new Resend(RESEND_API_KEY);

	try {
		const { error } = await resend.emails.send({
			from: CONTACT_FROM,
			to: EMAIL,
			replyTo: email,
			subject: `${isQuarantined ? '[Posible spam] ' : ''}Nuevo proyecto (${teamTypeLabel}) — ${name}`,
			html: await renderContactEmail(teamEmailData),
			text: contactEmailText(teamEmailData),
		});

		if (error) {
			console.error('Contact form: Resend rejected the email.', error);
			return json(sendError, 502);
		}
	} catch (error) {
		// Network failures or SDK errors must not crash the route.
		console.error('Contact form: unexpected error while sending.', error);
		return json(sendError, 500);
	}

	// Skip confirmation email for quarantined submissions to avoid auto-replying to spammers.
	if (!isQuarantined) {
		// The team already has the message, so a failed confirmation must not fail the request.
		await sendConfirmation(resend, {
			name,
			email,
			type: visitorTypeLabel,
			message,
			locale,
		});
	}

	return json({ ok: true }, 200);
}) satisfies APIRoute;

/** Lets the visitor know their message arrived. Replies go to the team's inbox. */
async function sendConfirmation(resend: Resend, data: ContactEmailData) {
	const locale = data.locale ?? DEFAULT_LOCALE;
	try {
		const { error } = await resend.emails.send({
			from: CONTACT_FROM,
			to: data.email,
			replyTo: EMAIL,
			subject: getTranslations(locale).confirmationEmail.subject,
			html: await renderConfirmationEmail(data),
			text: confirmationEmailText(data),
		});
		if (error) console.warn('Contact form: confirmation email not sent.', error);
	} catch (error) {
		console.warn('Contact form: confirmation email not sent.', error);
	}
}
