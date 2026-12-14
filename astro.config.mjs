// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},

	// The site stays static; only routes with `export const prerender = false` (the contact API) run on Vercel.
	adapter: vercel(),

	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en', 'pt'],
		routing: {
			prefixDefaultLocale: false,
		},
	},

	env: {
		schema: {
			RESEND_API_KEY: envField.string({ context: 'server', access: 'secret' }),
			// Sender address. Must belong to a domain verified in Resend; onboarding@resend.dev works for testing
			// but only delivers to the email of the Resend account.
			CONTACT_FROM: envField.string({
				context: 'server',
				access: 'secret',
				default: 'Ozen Web <onboarding@resend.dev>',
			}),
			// Upstash Redis (REST) for the contact form rate limit. Without them the limit is skipped.
			UPSTASH_REDIS_REST_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
			UPSTASH_REDIS_REST_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
			// Cloudflare Turnstile anti-bot check. Without them the verification is skipped (e.g. local dev).
			TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
			TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
		},
	},
});
