import githubStats from './data/github-stats.json';

// Single source of truth for site content.
// Edit values here and they update across every page.

export const SITE_TITLE = 'Spencer Zhao | Cofounder and engineer';
export const SITE_DESCRIPTION =
	'Spencer (Yunpeng) Zhao is a CoreSpeed cofounder with a computer engineering background, building backend systems, infrastructure, and products.';

export const CONTACT_EMAIL = 'yunpeng@corespeed.io';
export const CONTACT_PATH = `mailto:${CONTACT_EMAIL}`;

export const PROFILE = {
	name: 'Spencer Zhao',
	fullName: 'Yunpeng "Spencer" Zhao',
	handle: 'spinsirr',
	role: 'Cofounder and engineer',
	company: 'CoreSpeed',
	companyUrl: 'https://corespeed.io',
	location: 'San Jose, CA',
	email: CONTACT_EMAIL,
	subhead:
		'I’m building CoreSpeed and working on agents, memory, and backend systems. Here you’ll find my projects and notes on the decisions, bugs, and details along the way.',
};

export const STATS = [
	{ value: githubStats.commitsLast12Months.toLocaleString('en-US'), label: 'commits · last 12 mo' },
	{ value: githubStats.pullRequestsLast12Months.toLocaleString('en-US'), label: 'PRs · last 12 mo' },
	{ value: githubStats.publicRepositories.toLocaleString('en-US'), label: 'public repos' },
	{ value: githubStats.joinedYear.toString(), label: 'on GitHub since' },
];

export type SocialIcon = 'github' | 'x' | 'linkedin' | 'email';
export interface Social {
	name: string;
	href: string;
	icon: SocialIcon;
	handle: string;
}

export const SOCIALS: Social[] = [
	{ name: 'GitHub', href: 'https://github.com/spinsirr', icon: 'github', handle: '@spinsirr' },
	{ name: 'X', href: 'https://x.com/zhao_spenc', icon: 'x', handle: '@zhao_spenc' },
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/spencerzhyp',
		icon: 'linkedin',
		handle: 'spencerzhyp',
	},
	{
		name: 'Email',
		href: CONTACT_PATH,
		icon: 'email',
		handle: 'yunpeng@corespeed.io',
	},
];

export const NAV = [
	{ href: '/', label: 'Home' },
	{ href: '/projects', label: 'Projects' },
	{ href: '/blog', label: 'Writing' },
	{ href: '/about', label: 'About' },
];

export interface StackGroup {
	label: string;
	items: string[];
}

export const STACK: StackGroup[] = [
	{ label: 'Languages & runtime', items: ['TypeScript', 'SQL', 'Python', 'Rust', 'Bun', 'Node.js'] },
	{ label: 'Web', items: ['React', 'Next.js', 'React Router', 'TanStack Router', 'Tailwind CSS', 'Astro'] },
	{ label: 'Backend', items: ['Cloudflare Workers', 'Durable Objects', 'Hono'] },
	{ label: 'Data', items: ['Postgres', 'pgvector', 'Neon', 'Drizzle', 'Supabase'] },
	{ label: 'Agents', items: ['MCP', 'Vercel AI SDK', 'Zypher Agent'] },
	{ label: 'Auth & billing', items: ['WorkOS', 'Neon Auth', 'Stripe'] },
	{ label: 'Dev tools', items: ['Claude Code', 'Codex', 'Vitest', 'Playwright', 'Storybook'] },
];

export type ProjectGroup = 'CoreSpeed' | 'Products' | 'Open source' | 'Hardware';

export interface Project {
	slug: string;
	name: string;
	image: string;
	/** Generated images are conceptual and must be labeled as such in the UI. */
	imageKind: 'project' | 'illustration';
	/** Original public asset, when the image came from a project site. */
	imageSource?: string;
	blurb: string;
	/** Public timeline start, as YYYY-MM-DD or YYYY when the month is uncertain. */
	started: string;
	/** Visible timeline marker when only a broader period is known. */
	dateLabel?: string;
	tags: string[];
	group: ProjectGroup;
	/** Primary link — live product or repo. */
	href?: string;
	/** Actual public project source, when different from href. Never link private repos or adjacent templates here. */
	repo?: string;
	evidence?: { label: string; href: string };
	featured?: boolean;
	/** Small status label, e.g. "Live", "Current", "Sunset", or "OSS". */
	badge?: string;
}

export const PROJECTS: Project[] = [
	{
		slug: 'corespeed',
		name: 'CoreSpeed',
		image: '/projects/corespeed.webp',
		imageKind: 'illustration',
		blurb:
			'Managed app access, built-in tools, memory, and approvals that travel with an AI agent. I work on its gateway, billing, and public launch.',
		started: '2026-06-10',
		tags: ['Connectors', 'Memory', 'Approvals'],
		group: 'CoreSpeed',
		href: 'https://corespeed.io',
		evidence: { label: 'CoreSpeed launch announcement', href: 'https://corespeed.io/blog/introducing-corespeed' },
		featured: true,
		badge: 'Current',
	},
	{
		slug: 'paas',
		name: 'CoreSpeed PaaS',
		image: '/projects/paas.webp',
		imageKind: 'illustration',
		blurb:
			'A Git-driven PaaS for agent applications, with Kubernetes underneath and a Rust control plane.',
		started: '2025-08-22',
		tags: ['Rust', 'Kubernetes', 'PaaS'],
		group: 'CoreSpeed',
		badge: 'Sunset',
	},
	{
		slug: 'billing',
		name: 'CoreSpeed Billing',
		image: '/projects/billing.webp',
		imageKind: 'illustration',
		blurb:
			'A shared Stripe billing and usage-metering service for CoreSpeed products. Rebuilt on Cloudflare in 2026, then folded into the current platform.',
		started: '2025-01-20',
		tags: ['Stripe', 'Usage metering', 'Cloudflare'],
		group: 'CoreSpeed',
		badge: 'Absorbed',
	},
	{
		slug: 'mcp',
		name: 'MCP Gateway',
		image: '/projects/mcp.webp',
		imageKind: 'illustration',
		blurb:
			'A transparent proxy that brought MCP servers behind shared authentication, observability, and billing.',
		started: '2025-07-24',
		tags: ['MCP', 'OAuth', 'Observability'],
		group: 'CoreSpeed',
		badge: 'Sunset',
	},
	{
		slug: 'ai-gateway',
		name: 'AI Gateway',
		image: '/projects/ai-gateway.webp',
		imageKind: 'illustration',
		blurb:
			'A multi-provider proxy that normalized model APIs, routed requests, and attached usage billing. Its codebase later became today\'s CoreSpeed platform.',
		started: '2026-01-27',
		tags: ['Model routing', 'Vercel AI Gateway', 'Billing'],
		group: 'CoreSpeed',
		badge: 'Absorbed',
	},
	{
		slug: 'deckspeed',
		name: 'DeckSpeed',
		image: '/projects/deckspeed.webp',
		imageKind: 'illustration',
		blurb:
			'An AI presentation builder that turned prompts into editable slide decks and reached #1 on Product Hunt.',
		started: '2025-02-16',
		tags: ['AI', 'Presentations', 'Product Hunt'],
		group: 'CoreSpeed',
		evidence: { label: 'DeckSpeed launch results', href: 'https://www.einpresswire.com/article/841170290/corespeed-unveils-mission-to-redefine-ai-agent-deployment-with-agent-native-infrastructure' },
		badge: 'Sunset',
	},
	{
		slug: 'ag0',
		name: 'AG0',
		image: '/projects/ag0.webp',
		imageKind: 'illustration',
		blurb:
			'A hosted agent builder where users described an idea, then edited the generated agent\'s files, skills, and runtime in a browser workspace.',
		started: '2026-02-10',
		tags: ['Zypher', 'Sandboxes', 'Templates'],
		group: 'CoreSpeed',
		badge: 'Sunset',
	},
	{
		slug: 'xclaw',
		name: 'xclaw',
		image: '/projects/xclaw.webp',
		imageKind: 'illustration',
		blurb:
			'One-click OpenClaw deployment on Railway, bundled with a model gateway, reusable skills, and multi-platform messaging.',
		started: '2026-03-05',
		tags: ['OpenClaw', 'Railway', 'Skills'],
		group: 'CoreSpeed',
		badge: 'Sunset',
	},
	{
		slug: 'sarea',
		name: 'Sarea',
		image: '/projects/sarea.webp',
		imageKind: 'illustration',
		blurb:
			'An ambient-computing app for Mac power users that ran agent tasks quietly in the background. Its billing and gateway work carried into CoreSpeed.',
		started: '2026-05-22',
		tags: ['macOS', 'Agents', 'AI Gateway'],
		group: 'CoreSpeed',
		badge: 'Sunset',
	},
	{
		slug: 'buildlog',
		name: 'BuildLog',
		image: '/projects/buildlog.webp',
		imageKind: 'illustration',
		blurb: "Turns a team's commits, PRs, and releases into draft posts for X, LinkedIn, and Bluesky.",
		started: '2026-03-17',
		tags: ['Next.js 16', 'Supabase', 'AI SDK'],
		group: 'Products',
		href: 'https://buildlog.ink',
		repo: 'https://github.com/spinsirr/buildlog',
		featured: true,
		badge: 'Live',
	},
	{
		slug: 'fixo',
		name: 'Fixo',
		image: '/projects/fixo.webp',
		imageKind: 'project',
		imageSource: 'https://fixo.ink/hero-workshop-v2.png',
		blurb:
			'Started in late 2024 as HMLS. Today Fixo is an AI shop assistant for independent repair shops: it opens repair orders from customer descriptions, drafts estimates for staff review, and supports customer approval and scheduling.',
		started: '2024',
		dateLabel: 'Q4',
		tags: ['AI shop assistant', 'Estimates', 'Shop workflow'],
		group: 'Products',
		href: 'https://fixo.ink',
		evidence: { label: 'Fixo’s origins', href: 'https://fixo.ink/story' },
		featured: true,
	},
	{
		slug: 'hive',
		name: 'Hive',
		image: '/projects/hive.webp',
		imageKind: 'project',
		blurb:
			'A multiplayer coding-agent workspace. Claude Code or Codex runs in a cloud sandbox while teammates steer and review its changes. The public demo deployment is currently paused.',
		started: '2026-09-02',
		tags: ['Claude Code', 'Codex', 'Vercel Sandbox'],
		group: 'Products',
		href: 'https://github.com/spinsirr/hive',
		repo: 'https://github.com/spinsirr/hive',
		featured: true,
		badge: 'Demo paused',
	},
	{
		slug: 'ordercue',
		name: 'OrderCue',
		image: '/projects/ordercue.webp',
		imageKind: 'illustration',
		blurb:
			'A local-first browser extension that captures Amazon orders for follow-up, reimbursement, and resale. It can carry reviewed details to Facebook Marketplace; optional sync exposes narrow agent operations.',
		started: '2026-01-02',
		tags: ['Browser extension', 'Local-first', 'MCP'],
		group: 'Products',
		href: 'https://github.com/spinsirr/order-wizard',
		repo: 'https://github.com/spinsirr/order-wizard',
		featured: true,
	},
	{
		slug: 'zypher',
		name: 'Zypher Agent',
		image: '/projects/zypher.webp',
		imageKind: 'illustration',
		blurb:
			'A minimal, open-source framework for building AI agents with full control over tools, providers, and execution flow.',
		started: '2025-03-03',
		tags: ['TypeScript', 'Agents', 'Open source'],
		group: 'Open source',
		href: 'https://github.com/corespeed-io/zypher-agent',
		repo: 'https://github.com/corespeed-io/zypher-agent',
		evidence: { label: 'Spencer’s gateway contribution', href: 'https://github.com/corespeed-io/zypher-agent/pull/150' },
		badge: 'OSS',
		featured: true,
	},
	{
		slug: 'lore',
		name: 'Lore',
		image: '/projects/lore.webp',
		imageKind: 'illustration',
		blurb:
			'Open-source memory infrastructure on Postgres and pgvector, with row-level tenant isolation, evidence-aware evaluation, and indexing for exact Git revisions.',
		started: '2026-06-26',
		tags: ['Postgres', 'RLS', 'Code indexing'],
		group: 'Open source',
		href: 'https://github.com/corespeed-io/lore',
		repo: 'https://github.com/corespeed-io/lore',
		evidence: { label: 'Published memory benchmark', href: 'https://corespeed.io/bench/memory' },
		badge: 'OSS',
	},
	{
		slug: 'fpga-clock',
		name: 'FPGA Clock',
		image: '/projects/fpga-clock.webp',
		imageKind: 'illustration',
		blurb: 'A multi-function digital clock built in Verilog, running on an FPGA.',
		started: '2021-12-22',
		tags: ['Verilog', 'FPGA', 'Hardware'],
		group: 'Hardware',
		href: 'https://github.com/spinsirr/FPGA_Clock',
		repo: 'https://github.com/spinsirr/FPGA_Clock',
		featured: true,
	},
	{
		slug: 'mini-ups',
		name: 'Mini-UPS',
		image: '/projects/mini-ups.webp',
		imageKind: 'illustration',
		blurb:
			'A USB-powered lithium-battery uninterruptible power supply for Raspberry Pi and low-power MCUs.',
		started: '2021-12-22',
		tags: ['Hardware', 'Power', 'Embedded'],
		group: 'Hardware',
		href: 'https://github.com/spinsirr/Mini-UPS',
		repo: 'https://github.com/spinsirr/Mini-UPS',
	},
];
