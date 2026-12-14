import type { Translations } from './types';

export const en: Translations = {
	meta: {
		title: 'Ozen — Custom digital solutions',
		description: 'We design and build custom software, websites, apps, and AI automations.',
	},
	whatsappMessage: 'Hi! I would like to ask about a project or problem I need help with',
	nav: {
		ariaLabel: 'Main',
		logoAriaLabel: 'Ozen, go to top',
		footerLogoAriaLabel: 'Ozen, back to top',
		home: 'Home',
		services: 'Services',
		projects: 'Projects',
		process: 'Process',
		team: 'Team',
		cta: "Let's talk",
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		languageSwitcherLabel: 'Select language',
	},
	hero: {
		badge: 'Development studio · Chivilcoy',
		title: 'Custom digital solutions that power your business',
		description:
			'We design and build software, websites, apps, and AI automations. Fast, straightforward, and no fluff: we focus on what your business needs to grow.',
		primaryCta: 'Request a quote',
		secondaryCta: 'View projects',
		servicesAriaLabel: 'Services',
		services: ['Custom software', 'Websites', 'Apps', 'AI automations'],
	},
	services: {
		eyebrow: 'Services',
		title: 'Everything we can build for you',
		description:
			'From your first website to systems that run on their own. Pick where to start or combine whatever you need.',
		items: {
			web: {
				title: 'Websites',
				description: 'Company sites, landing pages, and online stores that are fast, modern, and easy to manage.',
			},
			ai: {
				title: 'AI automations',
				description: 'We connect your tools and add artificial intelligence to take repetitive tasks off your plate.',
			},
			whatsapp: {
				title: 'WhatsApp chatbots',
				description: '24/7 support: automated replies, bookings, orders, and inquiries right on WhatsApp.',
			},
			mobile: {
				title: 'Mobile apps',
				description: 'Android and iOS apps built for your customers or to keep your team organized.',
			},
			customSoftware: {
				title: 'Custom software',
				description: 'Management systems, dashboards, and internal tools tailored to how your business works.',
			},
			games: {
				title: 'Video games',
				description: "Have a game idea? Tell us about it and let's figure out how to bring it to life.",
				tag: 'Open to chat',
			},
		},
		banner: {
			title: 'Not sure what you need yet?',
			description:
				"When in doubt, tell us your problem and we'll find the solution together. Often the best idea comes from a good conversation.",
			primaryCta: 'Tell us your problem',
			whatsappCta: 'Message us on WhatsApp',
		},
	},
	projects: {
		eyebrow: 'Projects',
		title: "Some things we've already built",
		description: 'Projects we developed end to end, from the initial idea to a working product.',
		categoriesAriaLabel: 'Categories',
		viewProject: 'View project',
		opensInNewTab: '(opens in a new tab)',
		items: {
			rejunte: {
				title: 'Rejunte',
				description: 'AI-powered web chat that suggests healthy recipes based on what you have in your fridge.',
				tags: ['AI', 'Chatbot'],
				imageAlt: 'Rejunte screen on a smartphone showing the list of recipe chats.',
			},
			gestion: {
				title: 'GestiON',
				description:
					'Management and point-of-sale system for retail businesses: sales, products, customers, and cashiers in one place.',
				tags: ['Management system', 'Point of sale'],
				imageAlt: 'GestiON landing page featuring a tablet displaying a recorded sale.',
			},
			correlativas: {
				title: 'Prerequisite Roadmap',
				description:
					'Interactive prerequisite map for UNLu students to track completed courses and see what they can take next.',
				tags: ['Web app', 'Education'],
				imageAlt: 'Course prerequisite map for the UNLu Information Systems degree, organized by semester.',
			},
		},
		next: {
			title: 'Is your project next?',
			description: "Tell us what you have in mind and let's shape it together.",
			cta: "Let's get started",
		},
	},
	process: {
		eyebrow: 'Process',
		title: 'How we work',
		description:
			"A simple, transparent process: you'll always know where things stand, from our first chat to final delivery.",
		steps: [
			{
				title: 'Reach out',
				description: 'Message us on WhatsApp or via the form and tell us about your idea or the problem you want to solve.',
			},
			{
				title: 'Discovery call',
				description: 'We talk through the details to understand what you want to build, who it is for, and what it needs to solve.',
			},
			{
				title: 'Prototype',
				description:
					"In a short turnaround, we show you a prototype of what we'll build so you can review and give feedback before we start.",
				tag: 'Fast turnaround',
			},
			{
				title: 'Development',
				description: 'Once you approve the prototype, we move into full product development.',
				tag: '50% on approval',
			},
			{
				title: 'Progress updates',
				description:
					"We share progress throughout the entire process so there are no surprises and the result matches what you're looking for.",
			},
			{
				title: 'Delivery',
				description: 'We hand over the finished, working product, ready to use.',
				tag: '50% on delivery',
			},
		],
		payment: {
			eyebrow: 'Payment structure',
			title: 'Two payments, no surprises',
			items: [
				{ amount: '50%', title: 'On prototype approval', detail: 'To kick off development.' },
				{ amount: '50%', title: 'On delivery', detail: 'When you receive the finished product.' },
			],
			note: "You know from day one how much you'll pay and when.",
			cta: 'Tell us about your project',
		},
	},
	team: {
		eyebrow: 'Team',
		title: 'Three friends from Chivilcoy eager to build',
		description:
			"We're University Programming Technicians graduated from UTN. We love coding and we're excited to bring what we know into the real world.",
		photoAlt: (name) => `Photo of ${name}`,
		profileLinkSrOnly: (name) => ` for ${name} (opens in a new tab)`,
		members: {
			guido: {
				role: 'Backend developer · Databases',
				bio: 'Designs and optimizes databases so your business data stays organized, secure, and always available.',
			},
			santino: {
				role: 'Frontend developer · AI development',
				bio: 'Makes sure everything looks great and is easy to use, while leveraging AI to build faster and better.',
			},
			manuel: {
				role: 'Backend developer · Spring Boot · Java',
				bio: 'Builds the business logic and APIs that power every system under the hood with Spring Boot and Java.',
			},
		},
		facts: [
			'University Programming Technicians · UTN',
			'Based in Chivilcoy, Buenos Aires',
			'One team from idea to delivery',
		],
	},
	contact: {
		eyebrow: 'Contact',
		title: "Let's talk about your project",
		description:
			"Tell us what you have in mind. We'll reply, chat it through, and plan the best path forward together.",
		items: {
			email: 'Email',
			whatsapp: 'WhatsApp',
			instagram: 'Instagram',
			location: 'Location',
		},
		copy: 'Copy',
		copied: 'Copied!',
		copiedStatus: 'Email copied to clipboard',
		form: {
			title: 'Send us a message',
			honeypotLabel: 'Website',
			nameLabel: 'Name',
			namePlaceholder: 'Your name',
			emailLabel: 'Email address',
			emailPlaceholder: 'you@company.com',
			projectTypeLegend: 'Project type',
			projectTypes: {
				web: 'Website',
				app: 'App',
				ai: 'AI',
				chatbot: 'Chatbot',
				other: 'Other',
			},
			messageLabel: 'Tell us your idea',
			messagePlaceholder: 'What do you want to build or what problem do you want to solve?',
			submit: 'Send message',
			submitting: 'Sending…',
			success: 'Thank you! We received your message and will get back to you shortly.',
			fallbackError: "We couldn't send your message. Please try again or email us directly.",
			directEmailPrefix: 'You can also email us directly at',
		},
	},
	footer: {
		tagline: 'Custom digital solutions development studio. Software, web, apps, and AI automations.',
		navigationTitle: 'Navigation',
		contactTitle: 'Contact',
		rights: (year) => `© ${year} Ozen. All rights reserved.`,
	},
	api: {
		invalidFormat: 'Invalid format.',
		validationError: 'Please check your form details: name, valid email, and message.',
		turnstileError:
			"We couldn't verify you're human. Reload the page and try again, or reach out via email or WhatsApp.",
		rateLimitError: (minutes) =>
			`We've already received several messages from your connection. Please try again in ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} or email us directly.`,
		sendError: "We couldn't send your message. Please try again or email us directly.",
	},
	confirmationEmail: {
		subject: 'We received your message — Ozen',
		title: 'We received your message',
		subtitle: 'Development studio · Chivilcoy',
		preview: (firstName) => `Thanks, ${firstName}! We received your message and will get back to you shortly.`,
		tag: 'Message received',
		greeting: (firstName) => `Thanks, ${firstName}!`,
		receivedPrefix: 'We received your message about',
		receivedSuffix: 'and will get back to you shortly.',
		nextStepsLabel: 'What happens next',
		nextSteps: [
			{ title: 'We read your message', text: 'The three of us review it to make sure we understand what you need.' },
			{ title: 'We reply to you', text: "We'll write back by email to schedule a quick chat." },
			{ title: 'We discuss your idea', text: "Together we'll figure out what to build and how to get started." },
		],
		yourMessageLabel: 'Your message',
		forgotSomething: "Forgot something? Just reply to this email and we'll add it to the conversation.",
		footerReason: 'You received this email because you filled out the contact form on our website.',
		plainText: (firstName, typeLabel, message) =>
			`Thanks, ${firstName}!\n\nWe received your message about ${typeLabel} and will get back to you shortly.\n\nYour message:\n${message}\n\nForgot something? Just reply to this email and we'll add it to the conversation.\n\nOzen`,
	},
};
