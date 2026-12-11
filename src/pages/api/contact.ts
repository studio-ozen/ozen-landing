import type { APIRoute } from 'astro';
import { CONTACT_FROM, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';
import { EMAIL } from '../../data/site';
import { isBotEmail } from '../../lib/bot-filter';
import {
	confirmationEmailText,
	contactEmailText,
	renderConfirmationEmail,
	renderContactEmail,
	type ContactEmailData,
} from '../../lib/contact-email';
import { checkContactRateLimit } from '../../lib/rate-limit';

export const prerender = false;

const PROJECT_TYPES = ['Página web', 'App', 'IA', 'Chatbot', 'Otro'];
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

export const POST = (async (context) => {
	const { request } = context;
	let data: FormData;
	try {
		data = await request.formData();
	} catch {
		return json({ error: 'Formato inválido.' }, 400);
	}

	// Honeypot: real visitors never see or fill this field.
	if (field(data, 'empresa', 200)) return json({ ok: true }, 200);

	const name = field(data, 'nombre', 120);
	const email = field(data, 'email', 200);
	const type = field(data, 'tipo', 40);
	const message = field(data, 'mensaje', 5000);

	if (!name || !EMAIL_PATTERN.test(email) || !message || !PROJECT_TYPES.includes(type)) {
		return json({ error: 'Revisá los datos del formulario: nombre, email válido y mensaje.' }, 400);
	}

	// Silent drop for known bot/spam emails so bots think the submission succeeded.
	if (isBotEmail(email)) {
		console.info('Contact form: filtered bot email.', { email });
		return json({ ok: true }, 200);
	}

	// Checked after validation so a mistyped form doesn't use up attempts.
	const limit = await checkContactRateLimit(getClientIp(request, () => context.clientAddress));
	if (!limit.allowed) {
		const minutes = Math.ceil(limit.retryAfterSeconds / 60);
		return json(
			{
				error: `Ya recibimos varios mensajes desde tu conexión. Probá de nuevo en ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'} o escribinos directo por email.`,
			},
			429,
			{ 'Retry-After': String(limit.retryAfterSeconds) },
		);
	}

	const sendError = { error: 'No pudimos enviar el mensaje. Probá de nuevo o escribinos directo por email.' };

	if (!RESEND_API_KEY) {
		console.error('Contact form: RESEND_API_KEY is not set.');
		return json(sendError, 500);
	}

	const emailData = { name, email, type, message };
	const resend = new Resend(RESEND_API_KEY);

	try {
		const { error } = await resend.emails.send({
			from: CONTACT_FROM,
			to: EMAIL,
			replyTo: email,
			subject: `Nuevo proyecto (${type}) — ${name}`,
			html: await renderContactEmail(emailData),
			text: contactEmailText(emailData),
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

	// The team already has the message, so a failed confirmation must not fail the request.
	await sendConfirmation(resend, emailData);

		return json({ ok: true }, 200);
}) satisfies APIRoute;

/** Lets the visitor know their message arrived. Replies go to the team's inbox. */
async function sendConfirmation(resend: Resend, data: ContactEmailData) {
	try {
		const { error } = await resend.emails.send({
			from: CONTACT_FROM,
			to: data.email,
			replyTo: EMAIL,
			subject: 'Recibimos tu mensaje — Ozen',
			html: await renderConfirmationEmail(data),
			text: confirmationEmailText(data),
		});
		if (error) console.warn('Contact form: confirmation email not sent.', error);
	} catch (error) {
		console.warn('Contact form: confirmation email not sent.', error);
	}
}
