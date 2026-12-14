import type { ProjectTypeKey } from './config';

export interface Translations {
	meta: {
		title: string;
		description: string;
	};
	whatsappMessage: string;
	nav: {
		ariaLabel: string;
		logoAriaLabel: string;
		footerLogoAriaLabel: string;
		home: string;
		services: string;
		projects: string;
		process: string;
		team: string;
		cta: string;
		openMenu: string;
		closeMenu: string;
		languageSwitcherLabel: string;
	};
	hero: {
		badge: string;
		title: string;
		description: string;
		primaryCta: string;
		secondaryCta: string;
		servicesAriaLabel: string;
		services: readonly [string, string, string, string];
	};
	services: {
		eyebrow: string;
		title: string;
		description: string;
		items: {
			web: { title: string; description: string };
			ai: { title: string; description: string };
			whatsapp: { title: string; description: string };
			mobile: { title: string; description: string };
			customSoftware: { title: string; description: string };
			games: { title: string; description: string; tag: string };
		};
		banner: {
			title: string;
			description: string;
			primaryCta: string;
			whatsappCta: string;
		};
	};
	projects: {
		eyebrow: string;
		title: string;
		description: string;
		categoriesAriaLabel: string;
		viewProject: string;
		opensInNewTab: string;
		items: {
			rejunte: {
				title: string;
				description: string;
				tags: readonly string[];
				imageAlt: string;
			};
			gestion: {
				title: string;
				description: string;
				tags: readonly string[];
				imageAlt: string;
			};
			correlativas: {
				title: string;
				description: string;
				tags: readonly string[];
				imageAlt: string;
			};
		};
		next: {
			title: string;
			description: string;
			cta: string;
		};
	};
	process: {
		eyebrow: string;
		title: string;
		description: string;
		steps: readonly { title: string; description: string; tag?: string }[];
		payment: {
			eyebrow: string;
			title: string;
			items: readonly { amount: string; title: string; detail: string }[];
			note: string;
			cta: string;
		};
	};
	team: {
		eyebrow: string;
		title: string;
		description: string;
		photoAlt: (name: string) => string;
		profileLinkSrOnly: (name: string) => string;
		members: {
			guido: { role: string; bio: string };
			santino: { role: string; bio: string };
			manuel: { role: string; bio: string };
		};
		facts: readonly [string, string, string];
	};
	contact: {
		eyebrow: string;
		title: string;
		description: string;
		items: {
			email: string;
			whatsapp: string;
			instagram: string;
			location: string;
		};
		copy: string;
		copied: string;
		copiedStatus: string;
		form: {
			title: string;
			honeypotLabel: string;
			nameLabel: string;
			namePlaceholder: string;
			emailLabel: string;
			emailPlaceholder: string;
			projectTypeLegend: string;
			projectTypes: Record<ProjectTypeKey, string>;
			messageLabel: string;
			messagePlaceholder: string;
			submit: string;
			submitting: string;
			success: string;
			fallbackError: string;
			directEmailPrefix: string;
		};
	};
	footer: {
		tagline: string;
		navigationTitle: string;
		contactTitle: string;
		rights: (year: number) => string;
	};
	api: {
		invalidFormat: string;
		validationError: string;
		turnstileError: string;
		rateLimitError: (minutes: number) => string;
		sendError: string;
	};
	confirmationEmail: {
		subject: string;
		title: string;
		subtitle: string;
		preview: (firstName: string) => string;
		tag: string;
		greeting: (firstName: string) => string;
		receivedPrefix: string;
		receivedSuffix: string;
		nextStepsLabel: string;
		nextSteps: readonly { title: string; text: string }[];
		yourMessageLabel: string;
		forgotSomething: string;
		footerReason: string;
		plainText: (firstName: string, typeLabel: string, message: string) => string;
	};
}
