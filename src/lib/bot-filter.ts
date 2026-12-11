/**
 * Regex patterns that identify common bot, cold-outreach, and domain-scam emails.
 * Matched submissions are silently accepted (HTTP 200) without sending emails.
 */
const BOT_EMAIL_PATTERNS: readonly RegExp[] = [
	// Automated / non-human sender prefixes (e.g. domains@..., noreply@...).
	/^(?:no[-_.]?reply|do[-_.]?not[-_.]?reply|mailer[-_.]?daemon|postmaster|domains?|registrar|whois|dns)@/i,

	// Cold-outreach, lead-generation, SEO, and domain-renewal spam domains
	// (e.g. hello@ultraleadgeneration.com, hello@boostleadgen.com).
	/@[^@]*(?:lead[-_]?gen(?:eration)?|(?:get|buy|b2b|best|top|pro|ultra|boost)[-_]?leads?|cold[-_]?email|backlinks?|seo[-_]?(?:boost|rank|agency|services?)|domain[-_]?(?:registry|renewal|expired?|notice|alert)|search[-_]?(?:index|register|submit))/i,

	// Lookalike / brand-impersonation scam domains (e.g. domains@search-studiozen.site).
	/@[^@]*(?:(?:search|domain|register|renew|seo|index|mail|alert)[-_.]*studioo?zen|studioo?zen[-_.]*(?:search|domain|register|renew|seo|index|alert))/i,

	// High-spam / throwaway TLDs.
	/\.(?:site|top|click|loan|work|cfd|sbs|icu|buzz|rest|quest|monster|cyou|bond|tk|ml|ga|cf|gq|ru|su|pw)$/i,

	// Common disposable email providers.
	/@(?:mailinator\.com|guerrillamail\.\w+|temp-?mail\.\w+|yopmail\.\w+|10minutemail\.\w+|throwawaymail\.\w+|sharklasers\.com|trashmail\.\w+|dispostable\.com|maildrop\.cc|fakeinbox\.com|getnada\.com|mohmal\.com)$/i,

	// Gmail dot-salting bots (4+ dots in the local part, e.g. a.b.c.d.e@gmail.com).
	/^(?:[^.@]+\.){4,}[^.@]+@(?:gmail|googlemail)\.com$/i,
];

/** Returns true if the email matches a known bot or spam pattern. */
export function isBotEmail(email: string): boolean {
	const normalized = email.trim();
	return BOT_EMAIL_PATTERNS.some((pattern) => pattern.test(normalized));
}

export type SpamVerdict = 'allow' | 'quarantine' | 'drop';

export type SpamReasonId =
	| 'own_domain_greeting'
	| 'seo_sales_pitch'
	| 'cold_outreach'
	| 'generic_spam_pitch'
	| 'contains_url'
	| 'multiple_urls'
	| 'fast_submit'
	| 'missing_timing';

export interface SpamEvaluation {
	verdict: SpamVerdict;
	score: number;
	reasons: SpamReasonId[];
}

export interface SubmissionInput {
	name: string;
	email: string;
	message: string;
	/** Milliseconds between first form interaction/load and submit; null when missing (e.g. non-JS POST). */
	elapsedMs: number | null;
}

export const QUARANTINE_THRESHOLD = 3;
export const DROP_THRESHOLD = 7;
export const MIN_HUMAN_FILL_MS = 2500;

// Bot template addressing our own domain URL as the recipient (e.g. "Hello http://studiozen.site,").
const OWN_DOMAIN_GREETING =
	/(?:https?:\/\/(?:www\.)?studioo?zen\.site\b|^\s*(?:hello|hi|hey|dear)\s+(?:www\.)?studioo?zen\.site\b)/i;

// Unsolicited seller-framed SEO / traffic pitches (intentionally avoids matching buyers asking for SEO).
const SEO_SALES_PITCH_PATTERNS: readonly RegExp[] = [
	/\b(?:(?:we|our\s+(?:team|agency|company))\s+(?:offer|provide|specialize\s+in|deliver)\s+(?:[\w-]+\s+){0,3}(?:seo|search\s+engine|digital\s+marketing|link\s*building|backlinks?)|customized\s+seo\s+services?|grow\s+your\s+(?:website|site|organic)\s+traffic|boost\s+(?:your\s+)?(?:online\s+performance|search\s+rankings?|website\s+traffic|organic\s+traffic)|rank\s+your\s+(?:website|site)\s+(?:higher|on\s+(?:the\s+)?first\s+page)|first\s+page\s+of\s+google|link\s*building\s+services?|guest\s+post(?:ing)?\s+(?:services?|opportunities)|domain\s+authority\s+(?:boost|increase)|improve\s+your\s+(?:website(?:'s)?|site(?:'s)?)\s+(?:seo|ranking|rankings|traffic))\b/i,
	/\b(?:ofrecemos\s+(?:servicios\s+de\s+)?(?:seo|posicionamiento\s+web|marketing\s+digital|link\s*building)|aumentar\s+el\s+tr[áa]fico\s+de\s+tu\s+(?:web|sitio)|posicionar\s+tu\s+(?:web|sitio)\s+en\s+(?:la\s+primera\s+p[áa]gina|google)|mejorar\s+el\s+(?:seo|posicionamiento)\s+de\s+tu\s+(?:web|sitio))\b/i,
];

// Cold-outreach solicitation templates.
const COLD_OUTREACH_PATTERNS: readonly RegExp[] = [
	/\b(?:i\s+wanted\s+to\s+reach\s+out|reaching\s+out\s+to\s+see\s+if\s+you(?:'re|\s+are)\s+open|open\s+to\s+exploring\s+ways\s+to|share\s+your\s+target\s+keywords|target\s+keywords\s+and\s+target\s+market|i(?:'ll|\s+will)\s+send\s+(?:you\s+)?a\s+(?:full|free|detailed)\s+(?:proposal|audit|report)|send\s+(?:you\s+)?a\s+free\s+(?:seo\s+)?(?:audit|analysis|report)|with\s+no\s+obligation|just\s+reply\s+(?:yes|back)\s+if\s+you(?:'re|\s+are)\s+interested)\b/i,
	/\b(?:auditor[íi]a\s+(?:seo\s+)?gratuita|enviarte\s+una\s+propuesta\s+sin\s+compromiso|sin\s+ning[úu]n\s+compromiso\s+te\s+env[íi]o)\b/i,
];

// Lead lists, backlink packs, domain-renewal scams, and search-engine submission spam.
const GENERIC_SPAM_PITCH =
	/\b(?:buy\s+(?:b2b\s+)?leads?|b2b\s+leads?\s+(?:list|database)|verified\s+(?:email\s+)?leads?\s+list|backlinks?\s+packages?|domain\s+(?:expiration|renewal)\s+notice|search\s+engine\s+(?:submission|registration|listing)|submit\s+your\s+(?:website|site)\s+to\s+\d+\+?\s+search\s+engines?)\b/i;

const URL_PATTERN = /https?:\/\/[^\s<>]+/gi;

const REASON_LABELS: Record<SpamReasonId, string> = {
	own_domain_greeting: 'Saludo o mención con la URL del propio sitio',
	seo_sales_pitch: 'Oferta comercial no solicitada de SEO/tráfico',
	cold_outreach: 'Plantilla de prospección en frío (cold outreach)',
	generic_spam_pitch: 'Oferta típica de spam (leads, backlinks o renovación de dominio)',
	contains_url: 'Incluye un enlace externo',
	multiple_urls: 'Incluye múltiples enlaces',
	fast_submit: 'Envío más rápido que un humano (< 2,5 s)',
	missing_timing: 'Envío sin marca de tiempo del navegador',
};

/** Converts internal reason codes to readable Spanish labels for team emails. */
export function formatSpamReasons(reasons: readonly SpamReasonId[]): string[] {
	return reasons.map((reason) => REASON_LABELS[reason]);
}

/**
 * Scores a validated contact submission across independent content and behavioral signals.
 * Avoids dropping legitimate leads that casually mention "SEO" or share a URL:
 * - score < 3  -> allow (normal delivery + confirmation email)
 * - score 3..6 -> quarantine (tagged [Posible spam], no confirmation email)
 * - score >= 7 -> drop (silent HTTP 200, no emails sent)
 */
export function evaluateContactSubmission({ message, elapsedMs }: SubmissionInput): SpamEvaluation {
	const text = message.trim();
	let score = 0;
	const reasons: SpamReasonId[] = [];

	const add = (reason: SpamReasonId, weight: number) => {
		score += weight;
		reasons.push(reason);
	};

	if (OWN_DOMAIN_GREETING.test(text)) {
		add('own_domain_greeting', 5);
	}

	if (SEO_SALES_PITCH_PATTERNS.some((pattern) => pattern.test(text))) {
		add('seo_sales_pitch', 3);
	}

	if (COLD_OUTREACH_PATTERNS.some((pattern) => pattern.test(text))) {
		add('cold_outreach', 3);
	}

	if (GENERIC_SPAM_PITCH.test(text)) {
		add('generic_spam_pitch', 3);
	}

	const urlMatches = text.match(URL_PATTERN);
	if (urlMatches && urlMatches.length >= 2) {
		add('multiple_urls', 2);
	} else if (urlMatches && urlMatches.length === 1) {
		add('contains_url', 1);
	}

	if (elapsedMs === null) {
		add('missing_timing', 2);
	} else if (elapsedMs < MIN_HUMAN_FILL_MS) {
		add('fast_submit', 2);
	}

	const verdict: SpamVerdict =
		score >= DROP_THRESHOLD ? 'drop' : score >= QUARANTINE_THRESHOLD ? 'quarantine' : 'allow';

	return { verdict, score, reasons };
}
