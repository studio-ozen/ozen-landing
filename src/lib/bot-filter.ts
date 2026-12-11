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
