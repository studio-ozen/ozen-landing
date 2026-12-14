import {
	DEFAULT_LOCALE,
	LOCALES,
	LOCALE_META,
	PROJECT_TYPE_KEYS,
	isLocale,
	resolveLocale,
	type Locale,
	type ProjectTypeKey,
} from './config';
import { en } from './en';
import { es } from './es';
import { pt } from './pt';
import type { Translations } from './types';

const dictionaries: Record<Locale, Translations> = { es, en, pt };

export function getTranslations(locale: Locale = DEFAULT_LOCALE): Translations {
	return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

const LEGACY_SPANISH_PROJECT_TYPES: Record<string, ProjectTypeKey> = {
	'Página web': 'web',
	App: 'app',
	IA: 'ai',
	Chatbot: 'chatbot',
	Otro: 'other',
};

/** Maps either a canonical key (`web`) or a legacy Spanish label (`Página web`) to a ProjectTypeKey. */
export function parseProjectType(raw: string): ProjectTypeKey | null {
	if ((PROJECT_TYPE_KEYS as readonly string[]).includes(raw)) {
		return raw as ProjectTypeKey;
	}
	return LEGACY_SPANISH_PROJECT_TYPES[raw] ?? null;
}

export {
	DEFAULT_LOCALE,
	LOCALES,
	LOCALE_META,
	PROJECT_TYPE_KEYS,
	isLocale,
	resolveLocale,
	type Locale,
	type ProjectTypeKey,
	type Translations,
};
