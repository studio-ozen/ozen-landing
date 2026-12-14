export const LOCALES = ['es', 'en', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALE_META: Record<
	Locale,
	{ short: string; name: string; htmlLang: string; turnstileLang: string }
> = {
	es: { short: 'ES', name: 'Español', htmlLang: 'es', turnstileLang: 'es' },
	en: { short: 'EN', name: 'English', htmlLang: 'en', turnstileLang: 'en' },
	pt: { short: 'PT', name: 'Português', htmlLang: 'pt-BR', turnstileLang: 'pt-BR' },
};

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function resolveLocale(value: string | undefined): Locale {
	return isLocale(value) ? value : DEFAULT_LOCALE;
}

export const PROJECT_TYPE_KEYS = ['web', 'app', 'ai', 'chatbot', 'other'] as const;
export type ProjectTypeKey = (typeof PROJECT_TYPE_KEYS)[number];
