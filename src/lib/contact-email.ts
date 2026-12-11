import { experimental_AstroContainer } from 'astro/container';
import ConfirmationEmail from '../emails/ConfirmationEmail.astro';
import ContactEmail from '../emails/ContactEmail.astro';

export interface ContactEmailData {
	name: string;
	email: string;
	type: string;
	message: string;
	spamReasons?: string[];
}

// Note: the Container API is experimental in Astro and may change in minor releases.
let container: experimental_AstroContainer | undefined;

async function render(component: Parameters<experimental_AstroContainer['renderToString']>[0], props: object) {
	container ??= await experimental_AstroContainer.create();
	const html = await container.renderToString(component, { props, partial: false });
	// In dev, Astro tags elements with local source paths; they must never reach an inbox.
	return html.replace(/\s+data-astro-source-(?:file|loc)="[^"]*"/g, '');
}

/** Email to the team with the visitor's message. */
export const renderContactEmail = (data: ContactEmailData) => render(ContactEmail, data);

/** Confirmation email to the visitor. */
export const renderConfirmationEmail = (data: ContactEmailData) => render(ConfirmationEmail, data);

/** Plain-text fallbacks for clients that don't show HTML. */
export function contactEmailText({ name, email, type, message, spamReasons }: ContactEmailData): string {
	const spamHeader = spamReasons?.length
		? `[POSIBLE SPAM — no se envió correo de confirmación al remitente]\nSeñales: ${spamReasons.join(' · ')}\n\n`
		: '';
	return `${spamHeader}Nombre: ${name}\nEmail: ${email}\nTipo de proyecto: ${type}\n\n${message}`;
}

export function confirmationEmailText({ name, type, message }: ContactEmailData): string {
	const firstName = name.split(/\s+/)[0];
	return `¡Gracias, ${firstName}!\n\nRecibimos tu mensaje sobre ${type} y te vamos a responder a la brevedad.\n\nTu mensaje:\n${message}\n\n¿Te olvidaste de algo? Respondé este email y lo sumamos a la conversación.\n\nOzen`;
}
