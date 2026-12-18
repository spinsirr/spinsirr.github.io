import { PROJECTS } from '../consts';

export const PORTFOLIO_PROJECTS = {
	lore: {
		name: 'Lore',
		summary: 'I tested how well AI agents recall past conversations and traced errors back to the original chats.',
		source: {
			label: 'Memory study',
			href: 'https://corespeed.io/blog/how-we-took-longmemeval-from-80-to-94-without-touching-retrieval',
		},
		art: 0,
	},
	deckspeed: {
		name: 'DeckSpeed',
		summary: 'DeckSpeed turned prompts into editable slides. The service closed in October 2026.',
		source: {
			label: 'Launch announcement',
			href: 'https://www.einpresswire.com/article/841170290/corespeed-unveils-mission-to-redefine-ai-agent-deployment-with-agent-native-infrastructure',
		},
		art: 1,
	},
	'app-permissions': {
		name: 'App permissions',
		summary: 'I work on task permissions. An agent can read a Slack thread without being able to reply.',
		source: { label: 'Slack permissions', href: '/blog/scoping-permissions-for-an-agent-task/' },
		art: 2,
	},
	billing: {
		name: 'CoreSpeed Billing',
		summary: 'I built separate wallets so credits for one product stayed with that product.',
		source: { label: 'Billing and credits', href: 'https://corespeed.io/docs/billing' },
		art: 3,
	},
	'ai-gateway': {
		name: 'AI Gateway',
		summary: 'One API sent requests to different model providers and tracked usage.',
		source: null,
		art: 4,
	},
	ag0: {
		name: 'AG0',
		summary: 'You could describe an agent, then edit its files and skills in a browser.',
		source: null,
		art: 5,
	},
	fixo: {
		name: 'Fixo',
		summary: 'A repair shop can turn a customer’s description into a repair order.',
		source: { label: 'Estimates and approvals', href: 'https://fixo.ink/features/estimates' },
		art: 6,
	},
	buildlog: {
		name: 'BuildLog',
		summary: 'BuildLog turns changes in a GitHub repo into a draft release post.',
		source: { label: 'Source code', href: 'https://github.com/spinsirr/buildlog' },
		art: 7,
	},
	zypher: {
		name: 'Zypher Agent',
		summary: 'I maintain a TypeScript framework for building AI agents.',
		source: { label: 'Gateway contribution', href: 'https://github.com/corespeed-io/zypher-agent/pull/150' },
		art: 8,
	},
	ordercue: {
		name: 'OrderCue',
		summary: 'A browser extension saves Amazon orders for reimbursement or resale.',
		source: { label: 'Source code', href: 'https://github.com/spinsirr/order-wizard' },
		art: 9,
	},
	'mac-review': {
		name: 'Mac app design review',
		summary: 'I reviewed the Mac app design, including how people start a task from the keyboard.',
		source: null,
		art: 10,
	},
	ios: {
		name: 'CoreSpeed for iOS',
		summary: 'I helped design how messages move when you tap Send and tested the chat on my iPhone.',
		source: null,
		art: 11,
	},
	'web-release': {
		name: 'Web release checks',
		summary: 'I proposed blocking releases when a browser test fails.',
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
