import type { Translations } from './types';

export const es: Translations = {
	meta: {
		title: 'Ozen — Soluciones digitales a medida',
		description: 'Diseñamos y desarrollamos software, sitios web, apps y automatizaciones con IA.',
	},
	whatsappMessage: 'Hola, me gustaría consultarles acerca de un problema que estoy teniendo',
	nav: {
		ariaLabel: 'Principal',
		logoAriaLabel: 'Ozen, ir al inicio',
		footerLogoAriaLabel: 'Ozen, volver al inicio',
		home: 'Inicio',
		services: 'Servicios',
		projects: 'Proyectos',
		process: 'Proceso',
		team: 'Equipo',
		cta: 'Hablemos',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú',
		languageSwitcherLabel: 'Seleccionar idioma',
	},
	hero: {
		badge: 'Estudio de desarrollo · Chivilcoy',
		title: 'Soluciones digitales a medida que potencian tu negocio',
		description:
			'Diseñamos y desarrollamos software, sitios web, apps y automatizaciones con IA. Rápido, simple y sin vueltas: nos enfocamos en lo que tu negocio necesita para crecer.',
		primaryCta: 'Pedí tu presupuesto',
		secondaryCta: 'Ver proyectos',
		servicesAriaLabel: 'Servicios',
		services: ['Software a medida', 'Sitios web', 'Apps', 'Automatizaciones con IA'],
	},
	services: {
		eyebrow: 'Servicios',
		title: 'Todo lo que podemos construir para vos',
		description:
			'Desde tu primera página web hasta sistemas que trabajan solos. Elegí por dónde empezar o combiná lo que necesites.',
		items: {
			web: {
				title: 'Páginas web',
				description:
					'Sitios institucionales, landing pages y tiendas online rápidas, modernas y fáciles de administrar.',
			},
			ai: {
				title: 'Automatizaciones con IA',
				description:
					'Conectamos tus herramientas y sumamos inteligencia artificial para sacarte de encima las tareas repetitivas.',
			},
			whatsapp: {
				title: 'Chatbots de WhatsApp',
				description: 'Atención las 24 h: respuestas automáticas, turnos, pedidos y consultas directo desde WhatsApp.',
			},
			mobile: {
				title: 'Aplicaciones móviles',
				description: 'Apps para Android e iOS pensadas para tus clientes o para organizar el trabajo de tu equipo.',
			},
			customSoftware: {
				title: 'Software a medida',
				description: 'Sistemas de gestión, paneles y herramientas internas que se adaptan a cómo trabaja tu negocio.',
			},
			games: {
				title: 'Videojuegos',
				description: '¿Tenés una idea de juego? Contanos y vemos juntos cómo llevarla adelante.',
				tag: 'Se puede charlar',
			},
		},
		banner: {
			title: '¿No sabés bien qué necesitás?',
			description:
				'Ante la duda, contanos tu problema y le encontramos la solución juntos. Muchas veces la mejor idea sale de una buena charla.',
			primaryCta: 'Contanos tu problema',
			whatsappCta: 'Escribinos por WhatsApp',
		},
	},
	projects: {
		eyebrow: 'Proyectos',
		title: 'Algunas cosas que ya construimos',
		description: 'Proyectos que desarrollamos de punta a punta, desde la idea hasta el producto funcionando.',
		categoriesAriaLabel: 'Categorías',
		viewProject: 'Ver proyecto',
		opensInNewTab: '(se abre en una pestaña nueva)',
		items: {
			rejunte: {
				title: 'Rejunte',
				description:
					'Chat web con inteligencia artificial que te propone recetas saludables con lo que tenés en la heladera.',
				tags: ['IA', 'Chatbot'],
				imageAlt: 'Pantalla de Rejunte en un celular, con la lista de chats de recetas.',
			},
			gestion: {
				title: 'GestiON',
				description:
					'Sistema de gestión y punto de venta para comercios: ventas, productos, clientes y cajeros en un solo lugar.',
				tags: ['Sistema de gestión', 'Punto de venta'],
				imageAlt: 'Portada del sitio de GestiON con una tablet que muestra una venta registrada.',
			},
			correlativas: {
				title: 'Roadmap de correlativas',
				description:
					'Mapa de correlativas de la UNLu para ver qué materias tenés aprobadas y cuáles podés cursar después.',
				tags: ['Web app', 'Educación'],
				imageAlt: 'Mapa de materias de la Licenciatura en Sistemas de Información de la UNLu, por cuatrimestre.',
			},
		},
		next: {
			title: '¿Tu proyecto es el próximo?',
			description: 'Contanos qué tenés en mente y lo pensamos juntos.',
			cta: 'Empecemos',
		},
	},
	process: {
		eyebrow: 'Proceso',
		title: 'Cómo trabajamos',
		description:
			'Un proceso simple y transparente: vas a saber en qué estamos en cada momento, desde la primera charla hasta la entrega.',
		steps: [
			{
				title: 'Nos contactás',
				description:
					'Escribinos por WhatsApp o desde el formulario y contanos tu idea o el problema que querés resolver.',
			},
			{
				title: 'Entrevista',
				description:
					'Charlamos en detalle para entender bien qué querés construir, para quién es y qué tiene que resolver.',
			},
			{
				title: 'Prototipo',
				description:
					'En un plazo corto te mostramos un prototipo de lo que vamos a desarrollar, para que lo veas y opines antes de arrancar.',
				tag: 'Plazo corto',
			},
			{
				title: 'Desarrollo',
				description: 'Una vez que confirmás el prototipo, pasamos a la etapa de desarrollo real del producto.',
				tag: '50% al confirmar',
			},
			{
				title: 'Avances',
				description:
					'Te mostramos los avances durante todo el proceso, para que no quede ninguna duda y el resultado sea lo que buscás.',
			},
			{
				title: 'Entrega',
				description: 'Te entregamos el producto terminado y funcionando, listo para usar.',
				tag: '50% con la entrega',
			},
		],
		payment: {
			eyebrow: 'Forma de pago',
			title: 'Dos pagos, sin sorpresas',
			items: [
				{ amount: '50%', title: 'Al confirmar el prototipo', detail: 'Para arrancar con el desarrollo.' },
				{ amount: '50%', title: 'Con la entrega', detail: 'Cuando recibís el producto terminado.' },
			],
			note: 'Sabés desde el principio cuánto y cuándo pagás.',
			cta: 'Contanos tu proyecto',
		},
	},
	team: {
		eyebrow: 'Equipo',
		title: 'Tres amigos de Chivilcoy con ganas de construir',
		description:
			'Somos Técnicos Universitarios en Programación recibidos en la UTN. Nos gusta programar y estamos entusiasmados por llevar lo que sabemos al mundo real.',
		photoAlt: (name) => `Foto de ${name}`,
		profileLinkSrOnly: (name) => ` de ${name} (se abre en una pestaña nueva)`,
		members: {
			guido: {
				role: 'Desarrollador backend · Bases de datos',
				bio: 'Diseña y optimiza las bases de datos para que la información de tu negocio esté ordenada, segura y siempre disponible.',
			},
			santino: {
				role: 'Desarrollador frontend · Desarrollo con IA',
				bio: 'Se ocupa de que todo se vea bien y sea fácil de usar, y suma inteligencia artificial para desarrollar más rápido y mejor.',
			},
			manuel: {
				role: 'Desarrollador backend · Spring Boot · Java',
				bio: 'Construye la lógica y las APIs que hacen funcionar cada sistema por detrás, con Spring Boot y Java.',
			},
		},
		facts: [
			'Técnicos Universitarios en Programación · UTN',
			'Desde Chivilcoy, Buenos Aires',
			'Un mismo equipo de la idea a la entrega',
		],
	},
	contact: {
		eyebrow: 'Contacto',
		title: 'Hablemos de tu proyecto',
		description:
			'Contanos qué tenés en mente. Te respondemos, charlamos y armamos juntos el mejor camino para llevarlo adelante.',
		items: {
			email: 'Email',
			whatsapp: 'WhatsApp',
			instagram: 'Instagram',
			location: 'Ubicación',
		},
		copy: 'Copiar',
		copied: '¡Copiado!',
		copiedStatus: 'Email copiado al portapapeles',
		form: {
			title: 'Escribinos',
			honeypotLabel: 'Sitio web',
			nameLabel: 'Nombre',
			namePlaceholder: 'Tu nombre',
			emailLabel: 'Correo electrónico',
			emailPlaceholder: 'vos@empresa.com',
			projectTypeLegend: 'Tipo de proyecto',
			projectTypes: {
				web: 'Página web',
				app: 'App',
				ai: 'IA',
				chatbot: 'Chatbot',
				other: 'Otro',
			},
			messageLabel: 'Contanos tu idea',
			messagePlaceholder: '¿Qué querés construir o qué problema querés resolver?',
			submit: 'Enviar mensaje',
			submitting: 'Enviando…',
			success: '¡Gracias! Recibimos tu mensaje y te respondemos a la brevedad.',
			fallbackError: 'No pudimos enviar el mensaje. Probá de nuevo o escribinos directo por email.',
			directEmailPrefix: 'También podés escribirnos directo a',
		},
	},
	footer: {
		tagline: 'Estudio de desarrollo de soluciones digitales a medida. Software, web, apps y automatizaciones con IA.',
		navigationTitle: 'Navegación',
		contactTitle: 'Contacto',
		rights: (year) => `© ${year} Ozen. Todos los derechos reservados.`,
	},
	api: {
		invalidFormat: 'Formato inválido.',
		validationError: 'Revisá los datos del formulario: nombre, email válido y mensaje.',
		turnstileError:
			'No pudimos verificar que sos humano. Recargá la página e intentá de nuevo o escribinos por email o WhatsApp.',
		rateLimitError: (minutes) =>
			`Ya recibimos varios mensajes desde tu conexión. Probá de nuevo en ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'} o escribinos directo por email.`,
		sendError: 'No pudimos enviar el mensaje. Probá de nuevo o escribinos directo por email.',
	},
	confirmationEmail: {
		subject: 'Recibimos tu mensaje — Ozen',
		title: 'Recibimos tu mensaje',
		subtitle: 'Estudio de desarrollo · Chivilcoy',
		preview: (firstName) => `¡Gracias, ${firstName}! Recibimos tu mensaje y te respondemos a la brevedad.`,
		tag: 'Mensaje recibido',
		greeting: (firstName) => `¡Gracias, ${firstName}!`,
		receivedPrefix: 'Recibimos tu mensaje sobre',
		receivedSuffix: 'y te vamos a responder a la brevedad.',
		nextStepsLabel: 'Qué sigue',
		nextSteps: [
			{ title: 'Leemos tu mensaje', text: 'Lo revisamos entre los tres para entender bien qué necesitás.' },
			{ title: 'Te escribimos', text: 'Te respondemos por email para coordinar una charla.' },
			{ title: 'Charlamos tu idea', text: 'Vemos juntos qué conviene construir y cómo arrancar.' },
		],
		yourMessageLabel: 'Tu mensaje',
		forgotSomething: '¿Te olvidaste de algo? Respondé este email y lo sumamos a la conversación.',
		footerReason: 'Recibiste este email porque completaste el formulario de contacto de nuestro sitio.',
		plainText: (firstName, typeLabel, message) =>
			`¡Gracias, ${firstName}!\n\nRecibimos tu mensaje sobre ${typeLabel} y te vamos a responder a la brevedad.\n\nTu mensaje:\n${message}\n\n¿Te olvidaste de algo? Respondé este email y lo sumamos a la conversación.\n\nOzen`,
	},
};
