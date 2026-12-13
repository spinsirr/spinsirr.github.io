import { PROJECTS } from '../consts';


export const PORTFOLIO_PROJECTS = {
	lore: {
		name: 'Lore',
		summary: 'I tested how well AI agents recall past conversations and traced errors back to the original chats.',
		detail:
			'Of 41 wrong answers, 35 came from runs where the model already had the right conversation. We tested what happened when we changed the instructions and the model.',
		source: {
			label: 'Memory study',
			href: 'https://corespeed.io/blog/how-we-took-longmemeval-from-80-to-94-without-touching-retrieval',
		},
		art: 0,
	},
	deckspeed: {
		name: 'DeckSpeed',
		summary: 'DeckSpeed turned prompts into editable slides. The service closed in October 2026.',
		detail: 'You could start with an outline, then edit each slide. DeckSpeed ranked first on Product Hunt on launch day.',
		source: {
			label: 'Launch announcement',
			href: 'https://www.einpresswire.com/article/841170290/corespeed-unveils-mission-to-redefine-ai-agent-deployment-with-agent-native-infrastructure',
		},
		art: 1,
	},
	'app-permissions': {
		name: 'App permissions',
		summary: 'I work on task permissions. An agent can read a Slack thread without being able to reply.',
		detail:
			'A user connects Slack once. A task can narrow the list of actions. When an agent calls a tool, the gateway checks both lists.',
		source: { label: 'Slack permissions', href: '/blog/scoping-permissions-for-an-agent-task/' },
		art: 2,
	},
	billing: {
		name: 'CoreSpeed Billing',
		summary: 'I built separate wallets so credits for one product stayed with that product.',
		detail:
			'I separated wallet balances from Stripe customer records. That let us grant credits without creating a Stripe customer. The billing service later became part of CoreSpeed.',
		source: { label: 'Billing and credits', href: 'https://corespeed.io/docs/billing' },
		art: 3,
	},
	'ai-gateway': {
		name: 'AI Gateway',
		summary: 'One API sent requests to different model providers and tracked usage.',
		detail:
			'Each provider expected a different request format. The gateway translated the request and recorded usage. That code later became part of CoreSpeed.',
		source: { label: 'Project timeline', href: '/projects/timeline/' },
		art: 4,
	},
	ag0: {
		name: 'AG0',
		summary: 'You could describe an agent, then edit its files and skills in a browser.',
		detail:
			'AG0 opened a workspace with the generated agent’s files and runtime. You could adjust the agent there. We later retired AG0.',
		source: { label: 'Project timeline', href: '/projects/timeline/' },
		art: 5,
	},
	fixo: {
		name: 'Fixo',
		summary: 'A repair shop can turn a customer’s description into a repair order.',
		detail: 'The shop reviews the estimate. The customer can approve the work and book a time.',
		source: { label: 'Estimates and approvals', href: 'https://fixo.ink/features/estimates' },
		art: 6,
	},
	buildlog: {
		name: 'BuildLog',
		summary: 'BuildLog turns changes in a GitHub repo into a draft release post.',
		detail: 'The team can review the draft before posting to X, LinkedIn, or Bluesky.',
		source: { label: 'Source code', href: 'https://github.com/spinsirr/buildlog' },
		art: 7,
	},
	zypher: {
		name: 'Zypher Agent',
		summary: 'I maintain a TypeScript framework for building AI agents.',
		detail:
			'The framework gives a developer control over which tools an agent can call. I added support for custom headers with Cloudflare Gateway.',
		source: { label: 'Gateway contribution', href: 'https://github.com/corespeed-io/zypher-agent/pull/150' },
		art: 8,
	},
	ordercue: {
		name: 'OrderCue',
		summary: 'A browser extension saves Amazon orders for reimbursement or resale.',
		detail: 'You can review the order details locally before using them in a resale listing.',
		source: { label: 'Source code', href: 'https://github.com/spinsirr/order-wizard' },
		art: 9,
	},
	'mac-review': {
		name: 'Mac app design review',
		summary: 'I reviewed the Mac app design, including how people start a task from the keyboard.',
		detail: 'Press Option and Space, type a task, then press Return. You can pick up a recent task from the menu bar.',
		source: null,
		art: 10,
	},
	ios: {
		name: 'CoreSpeed for iOS',
		summary: 'I helped design how messages move when you tap Send and tested the chat on my iPhone.',
		detail:
			'Your message slides to the top, leaving room for the reply. I chose to keep the native text field so it moves with the keyboard.',
		source: null,
		art: 11,
	},
	'web-release': {
		name: 'Web release checks',
		summary: 'I proposed blocking releases when a browser test fails.',
		detail:
			'Our tests sign in and walk through the web app after each merge. If a step fails, the release waits while we check the app and the test.',
		source: null,
		art: 12,
	},
} as const;

export type PortfolioProjectId = keyof typeof PORTFOLIO_PROJECTS;

export function projectLink(name: string, key: 'href' | 'repo' = 'href') {
	const link = PROJECTS.find((project) => project.name === name)?.[key];
	if (!link) throw new Error(`Missing ${key} for project ${name}`);
	return link;
}
