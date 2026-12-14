import { DEFAULT_LOCALE, getTranslations, type Locale } from '../i18n';

// Contact links used across the site.
export const WHATSAPP_NUMBER = '+54 9 2346 50-7674';
const WHATSAPP_PHONE = '5492346507674';

export function getWhatsAppUrl(locale: Locale = DEFAULT_LOCALE): string {
	const message = getTranslations(locale).whatsappMessage;
	return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = getWhatsAppUrl(DEFAULT_LOCALE);

export const EMAIL = 'ozen.devs@gmail.com';
export const INSTAGRAM_HANDLE = '@ozen.devs';
export const INSTAGRAM_URL = 'https://www.instagram.com/ozen.devs/';
export const LOCATION = 'Chivilcoy, Buenos Aires';
