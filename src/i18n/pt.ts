import type { Translations } from './types';

export const pt: Translations = {
	meta: {
		title: 'Ozen — Soluções digitais sob medida',
		description: 'Projetamos e desenvolvemos software, sites, aplicativos e automações com IA.',
	},
	whatsappMessage: 'Olá! Gostaria de conversar sobre um projeto ou problema que estou tendo',
	nav: {
		ariaLabel: 'Principal',
		logoAriaLabel: 'Ozen, ir para o início',
		footerLogoAriaLabel: 'Ozen, voltar ao início',
		home: 'Início',
		services: 'Serviços',
		projects: 'Projetos',
		process: 'Processo',
		team: 'Equipe',
		cta: 'Vamos conversar',
		openMenu: 'Abrir menu',
		closeMenu: 'Fechar menu',
		languageSwitcherLabel: 'Selecionar idioma',
	},
	hero: {
		badge: 'Estúdio de desenvolvimento · Chivilcoy',
		title: 'Soluções digitais sob medida que impulsionam o seu negócio',
		description:
			'Projetamos e desenvolvemos software, sites, aplicativos e automações com IA. Rápido, simples e sem enrolação: focamos no que o seu negócio precisa para crescer.',
		primaryCta: 'Peça seu orçamento',
		secondaryCta: 'Ver projetos',
		servicesAriaLabel: 'Serviços',
		services: ['Software sob medida', 'Sites', 'Aplicativos', 'Automações com IA'],
	},
	services: {
		eyebrow: 'Serviços',
		title: 'Tudo o que podemos construir para você',
		description:
			'Do seu primeiro site até sistemas que funcionam sozinhos. Escolha por onde começar ou combine o que precisar.',
		items: {
			web: {
				title: 'Sites',
				description: 'Sites institucionais, landing pages e lojas virtuais rápidos, modernos e fáceis de gerenciar.',
			},
			ai: {
				title: 'Automações com IA',
				description:
					'Conectamos suas ferramentas e adicionamos inteligência artificial para eliminar as tarefas repetitivas.',
			},
			whatsapp: {
				title: 'Chatbots no WhatsApp',
				description: 'Atendimento 24h: respostas automáticas, agendamentos, pedidos e dúvidas direto pelo WhatsApp.',
			},
			mobile: {
				title: 'Aplicativos móveis',
				description: 'Apps para Android e iOS pensados para seus clientes ou para organizar o trabalho da sua equipe.',
			},
			customSoftware: {
				title: 'Software sob medida',
				description: 'Sistemas de gestão, painéis e ferramentas internas adaptados ao jeito que o seu negócio trabalha.',
			},
			games: {
				title: 'Videogames',
				description: 'Tem uma ideia de jogo? Conte para nós e vemos juntos como tirá-la do papel.',
				tag: 'Podemos conversar',
			},
		},
		banner: {
			title: 'Ainda não sabe bem do que precisa?',
			description:
				'Na dúvida, conte o seu problema e encontramos a solução juntos. Muitas vezes a melhor ideia nasce de uma boa conversa.',
			primaryCta: 'Conte seu problema',
			whatsappCta: 'Fale pelo WhatsApp',
		},
	},
	projects: {
		eyebrow: 'Projetos',
		title: 'Algumas coisas que já construímos',
		description: 'Projetos que desenvolvemos de ponta a ponta, da ideia inicial ao produto funcionando.',
		categoriesAriaLabel: 'Categorias',
		viewProject: 'Ver projeto',
		opensInNewTab: '(abre em uma nova aba)',
		items: {
			rejunte: {
				title: 'Rejunte',
				description:
					'Chat web com inteligência artificial que sugere receitas saudáveis com o que você tem na geladeira.',
				tags: ['IA', 'Chatbot'],
				imageAlt: 'Tela do Rejunte em um celular, mostrando a lista de chats de receitas.',
			},
			gestion: {
				title: 'GestiON',
				description:
					'Sistema de gestão e ponto de venda para comércios: vendas, produtos, clientes e operadores em um só lugar.',
				tags: ['Sistema de gestão', 'Ponto de venda'],
				imageAlt: 'Capa do site do GestiON com um tablet exibindo uma venda registrada.',
			},
			correlativas: {
				title: 'Mapa de pré-requisitos',
				description:
					'Mapa de pré-requisitos da UNLu para acompanhar disciplinas concluídas e ver quais você pode cursar em seguida.',
				tags: ['Web app', 'Educação'],
				imageAlt: 'Mapa de disciplinas da graduação em Sistemas de Informação da UNLu, organizado por semestre.',
			},
		},
		next: {
			title: 'O seu projeto é o próximo?',
			description: 'Conte o que você tem em mente e vamos pensar juntos.',
			cta: 'Vamos começar',
		},
	},
	process: {
		eyebrow: 'Processo',
		title: 'Como trabalhamos',
		description:
			'Um processo simples e transparente: você acompanha em que etapa estamos a todo momento, da primeira conversa até a entrega.',
		steps: [
			{
				title: 'Você entra em contato',
				description:
					'Envie uma mensagem pelo WhatsApp ou pelo formulário e conte sua ideia ou o problema que quer resolver.',
			},
			{
				title: 'Entrevista',
				description:
					'Conversamos em detalhes para entender bem o que você quer construir, para quem é e o que precisa resolver.',
			},
			{
				title: 'Protótipo',
				description:
					'Em pouco tempo apresentamos um protótipo do que vamos desenvolver, para você ver e opinar antes de começarmos.',
				tag: 'Prazo curto',
			},
			{
				title: 'Desenvolvimento',
				description: 'Assim que você aprova o protótipo, passamos para o desenvolvimento real do produto.',
				tag: '50% na aprovação',
			},
			{
				title: 'Acompanhamento',
				description:
					'Mostramos os avanços durante todo o processo, para que não fique nenhuma dúvida e o resultado seja exatamente o que você procura.',
			},
			{
				title: 'Entrega',
				description: 'Entregamos o produto pronto e funcionando, preparado para uso.',
				tag: '50% na entrega',
			},
		],
		payment: {
			eyebrow: 'Forma de pagamento',
			title: 'Dois pagamentos, sem surpresas',
			items: [
				{ amount: '50%', title: 'Na aprovação do protótipo', detail: 'Para iniciar o desenvolvimento.' },
				{ amount: '50%', title: 'Na entrega', detail: 'Quando você recebe o produto pronto.' },
			],
			note: 'Você sabe desde o início quanto e quando vai pagar.',
			cta: 'Conte sobre o seu projeto',
		},
	},
	team: {
		eyebrow: 'Equipe',
		title: 'Três amigos de Chivilcoy com vontade de construir',
		description:
			'Somos Técnicos Universitários em Programação formados pela UTN. Gostamos de programar e estamos animados para levar o que sabemos ao mundo real.',
		photoAlt: (name) => `Foto de ${name}`,
		profileLinkSrOnly: (name) => ` de ${name} (abre em uma nova aba)`,
		members: {
			guido: {
				role: 'Desenvolvedor backend · Bancos de dados',
				bio: 'Projeta e otimiza bancos de dados para que as informações do seu negócio fiquem organizadas, seguras e sempre disponíveis.',
			},
			santino: {
				role: 'Desenvolvedor frontend · Desenvolvimento com IA',
				bio: 'Cuida para que tudo fique bonito e fácil de usar, além de integrar inteligência artificial para desenvolver mais rápido e melhor.',
			},
			manuel: {
				role: 'Desenvolvedor backend · Spring Boot · Java',
				bio: 'Constrói a lógica e as APIs que fazem cada sistema funcionar por trás dos panos, com Spring Boot e Java.',
			},
		},
		facts: [
			'Técnicos Universitários em Programação · UTN',
			'De Chivilcoy, Buenos Aires',
			'A mesma equipe da ideia à entrega',
		],
	},
	contact: {
		eyebrow: 'Contato',
		title: 'Vamos falar do seu projeto',
		description:
			'Conte o que você tem em mente. Respondemos, conversamos e definimos juntos o melhor caminho para tirar do papel.',
		items: {
			email: 'E-mail',
			whatsapp: 'WhatsApp',
			instagram: 'Instagram',
			location: 'Localização',
		},
		copy: 'Copiar',
		copied: 'Copiado!',
		copiedStatus: 'E-mail copiado para a área de transferência',
		form: {
			title: 'Escreva para nós',
			honeypotLabel: 'Site',
			nameLabel: 'Nome',
			namePlaceholder: 'Seu nome',
			emailLabel: 'E-mail',
			emailPlaceholder: 'voce@empresa.com',
			projectTypeLegend: 'Tipo de projeto',
			projectTypes: {
				web: 'Site',
				app: 'App',
				ai: 'IA',
				chatbot: 'Chatbot',
				other: 'Outro',
			},
			messageLabel: 'Conte sua ideia',
			messagePlaceholder: 'O que você quer construir ou qual problema quer resolver?',
			submit: 'Enviar mensagem',
			submitting: 'Enviando…',
			success: 'Obrigado! Recebemos sua mensagem e responderemos em breve.',
			fallbackError: 'Não foi possível enviar a mensagem. Tente novamente ou escreva diretamente por e-mail.',
			directEmailPrefix: 'Você também pode nos escrever diretamente em',
		},
	},
	footer: {
		tagline: 'Estúdio de desenvolvimento de soluções digitais sob medida. Software, web, apps e automações com IA.',
		navigationTitle: 'Navegação',
		contactTitle: 'Contato',
		rights: (year) => `© ${year} Ozen. Todos os direitos reservados.`,
	},
	api: {
		invalidFormat: 'Formato inválido.',
		validationError: 'Confira os dados do formulário: nome, e-mail válido e mensagem.',
		turnstileError:
			'Não foi possível verificar que você é humano. Recarregue a página e tente novamente, ou fale conosco por e-mail ou WhatsApp.',
		rateLimitError: (minutes) =>
			`Já recebemos várias mensagens da sua conexão. Tente novamente em ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'} ou escreva diretamente por e-mail.`,
		sendError: 'Não foi possível enviar a mensagem. Tente novamente ou escreva diretamente por e-mail.',
	},
	confirmationEmail: {
		subject: 'Recebemos sua mensagem — Ozen',
		title: 'Recebemos sua mensagem',
		subtitle: 'Estúdio de desenvolvimento · Chivilcoy',
		preview: (firstName) => `Obrigado, ${firstName}! Recebemos sua mensagem e responderemos em breve.`,
		tag: 'Mensagem recebida',
		greeting: (firstName) => `Obrigado, ${firstName}!`,
		receivedPrefix: 'Recebemos sua mensagem sobre',
		receivedSuffix: 'e vamos responder em breve.',
		nextStepsLabel: 'Próximos passos',
		nextSteps: [
			{ title: 'Lemos sua mensagem', text: 'Nós três analisamos juntos para entender bem o que você precisa.' },
			{ title: 'Entramos em contato', text: 'Respondemos por e-mail para combinar uma conversa.' },
			{ title: 'Conversamos sobre sua ideia', text: 'Definimos juntos o que vale a pena construir e como começar.' },
		],
		yourMessageLabel: 'Sua mensagem',
		forgotSomething: 'Esqueceu alguma coisa? Responda este e-mail que adicionamos à conversa.',
		footerReason: 'Você recebeu este e-mail porque preencheu o formulário de contato em nosso site.',
		plainText: (firstName, typeLabel, message) =>
			`Obrigado, ${firstName}!\n\nRecebemos sua mensagem sobre ${typeLabel} e vamos responder em breve.\n\nSua mensagem:\n${message}\n\nEsqueceu alguma coisa? Responda este e-mail que adicionamos à conversa.\n\nOzen`,
	},
};
