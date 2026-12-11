import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { evaluateContactSubmission, formatSpamReasons, isBotEmail } from './bot-filter.ts';

describe('isBotEmail', () => {
	it('flags known bot/scam/disposable emails', () => {
		assert.equal(isBotEmail('domains@search-studiozen.site'), true);
		assert.equal(isBotEmail('hello@ultraleadgeneration.com'), true);
		assert.equal(isBotEmail('test@mailinator.com'), true);
		assert.equal(isBotEmail('a.b.c.d.e@gmail.com'), true);
	});

	it('allows legitimate Gmail and business emails', () => {
		assert.equal(isBotEmail('nicolebennett040@gmail.com'), false);
		assert.equal(isBotEmail('cliente@miempresa.com.ar'), false);
		assert.equal(isBotEmail('martinlopez@gmail.com'), false);
	});
});

describe('evaluateContactSubmission', () => {
	it('allows a legitimate Spanish client asking for a website with good SEO', () => {
		const result = evaluateContactSubmission({
			name: 'Martín López',
			email: 'martinlopez@gmail.com',
			message:
				'Hola chicos, tengo un estudio jurídico en Chivilcoy y necesito una página web nueva con buen SEO para aparecer primero en Google. ¿Podemos charlar?',
			elapsedMs: 18_000,
		});

		assert.equal(result.verdict, 'allow');
		assert.equal(result.score, 0);
		assert.deepEqual(result.reasons, []);
	});

	it('allows a legitimate English client asking about SEO and sharing their own website URL', () => {
		const result = evaluateContactSubmission({
			name: 'John Smith',
			email: 'john@acme.com',
			message:
				'Hi Ozen team, here is our current site https://acme.com. Do you offer web redesign and SEO improvements? We need to launch next quarter.',
			elapsedMs: 12_000,
		});

		assert.equal(result.verdict, 'allow');
		assert.equal(result.score, 1);
		assert.deepEqual(result.reasons, ['contains_url']);
	});

	it('allows a legitimate client who mentions studiozen.site naturally in Spanish', () => {
		const result = evaluateContactSubmission({
			name: 'Carla Gómez',
			email: 'carla@gmail.com',
			message: 'Hola! Encontré studiozen.site y me encantaron sus proyectos. Quiero hacer un chatbot de WhatsApp.',
			elapsedMs: 9_000,
		});

		assert.equal(result.verdict, 'allow');
		assert.equal(result.score, 0);
	});

	it('allows a legitimate fast-pasted submission with clean content', () => {
		const result = evaluateContactSubmission({
			name: 'Juan Pérez',
			email: 'juan@gmail.com',
			message: 'Hola, quiero cotizar una app móvil para turnos médicos.',
			elapsedMs: 800,
		});

		assert.equal(result.verdict, 'allow');
		assert.equal(result.score, 2);
		assert.deepEqual(result.reasons, ['fast_submit']);
	});

	it('drops the exact Nicole Bennet SEO spam submission from a Gmail address', () => {
		const result = evaluateContactSubmission({
			name: 'Nicole Bennet',
			email: 'nicolebennett040@gmail.com',
			message: `Hello http://studiozen.site,

I wanted to reach out to see if you're open to exploring ways to grow your website traffic and boost online performance.

We offer customized SEO services that deliver measurable improvements.

Once you share your target keywords and target market, I'll send a full proposal.

Best Regards,
Nicole`,
			elapsedMs: 10_000,
		});

		assert.equal(result.verdict, 'drop');
		assert.ok(result.score >= 7, `Expected score >= 7, got ${result.score}`);
		assert.ok(result.reasons.includes('own_domain_greeting'));
		assert.ok(result.reasons.includes('seo_sales_pitch'));
		assert.ok(result.reasons.includes('cold_outreach'));
	});

	it('quarantines borderline Spanish SEO agency pitches instead of silently dropping them', () => {
		const result = evaluateContactSubmission({
			name: 'Agencia Digital',
			email: 'contacto@agenciadigital.com',
			message: 'Hola, ofrecemos servicios de SEO para tu sitio https://agenciadigital.com. Te mando info si te interesa.',
			elapsedMs: 14_000,
		});

		assert.equal(result.verdict, 'quarantine');
		assert.equal(result.score, 4);
		assert.deepEqual(result.reasons, ['seo_sales_pitch', 'contains_url']);
	});

	it('escalates fast automated SEO pitches without own-domain greeting to drop', () => {
		const result = evaluateContactSubmission({
			name: 'Alex',
			email: 'alex.marketing99@gmail.com',
			message:
				"I wanted to reach out to see if you're open to exploring ways to grow your website traffic. We offer customized SEO services. Once you share your target keywords, I'll send a full proposal.",
			elapsedMs: 500,
		});

		assert.equal(result.verdict, 'drop');
		assert.equal(result.score, 8);
	});

	it('formats reasons into readable Spanish labels', () => {
		const labels = formatSpamReasons(['seo_sales_pitch', 'contains_url']);
		assert.equal(labels.length, 2);
		assert.ok(labels[0].includes('SEO'));
	});
});
