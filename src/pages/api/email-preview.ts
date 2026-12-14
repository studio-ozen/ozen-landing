import type { APIRoute } from 'astro';
import { getTranslations, resolveLocale } from '../../i18n';
import { renderConfirmationEmail, renderContactEmail } from '../../lib/contact-email';

export const prerender = false;

/**
 * Dev-only preview of the emails:
 *   http://localhost:4321/api/email-preview                       (to the team)
 *   http://localhost:4321/api/email-preview?spam                  (to the team, quarantined)
 *   http://localhost:4321/api/email-preview?confirmacion          (to the visitor, es)
 *   http://localhost:4321/api/email-preview?confirmacion&lang=en  (to the visitor, en)
 *   http://localhost:4321/api/email-preview?confirmacion&lang=pt  (to the visitor, pt)
 */
export const GET = (async ({ url }) => {
	if (!import.meta.env.DEV) return new Response(null, { status: 404 });

	const isConfirmation = url.searchParams.has('confirmacion');
	const isSpam = url.searchParams.has('spam');
	const locale = resolveLocale(url.searchParams.get('lang') ?? undefined);
	const typeLabel = getTranslations(locale).contact.form.projectTypes.web;
	const render = isConfirmation ? renderConfirmationEmail : renderContactEmail;
	const html = await render(
		isSpam
			? {
					name: 'Agencia Digital',
					email: 'contacto@ejemplo.com',
					type: 'Página web',
					message: 'Hola, ofrecemos servicios de SEO para tu sitio https://ejemplo.com. Te mando propuesta.',
					spamReasons: ['Oferta comercial no solicitada de SEO/tráfico', 'Incluye un enlace externo'],
				}
			: {
					name: 'Lucía Fernández',
					email: 'lucia@ejemplo.com',
					type: typeLabel,
					locale,
					message:
						'Hola! Tengo una panadería en Chivilcoy y quiero una página para mostrar los productos y tomar pedidos.\n\n¿Podemos charlar esta semana?',
				},
	);
	return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}) satisfies APIRoute;
