import { PROJECTS } from '../consts';
import { PORTFOLIO_PROJECTS, projectLink, type PortfolioProjectId } from './portfolio-projects';

type ProjectLink = { label: string; href: string };

export interface ProjectDetail {
	slug: string;
	name: string;
	art: number | string;
	illustration?: boolean;
	intro: string;
	tech: string;
	heading: string;
	paragraphs: readonly string[];
	caption?: string;
	source?: ProjectLink;
	related?: ProjectLink;
	timelineOnly?: boolean;
}

function portfolio(slug: PortfolioProjectId) {
	const { name, art, source } = PORTFOLIO_PROJECTS[slug];
	return { slug, name, art, source: source ?? undefined };
}

function timeline(slug: string) {
	const project = PROJECTS.find((entry) => entry.slug === slug);
	if (!project) throw new Error(`Missing timeline project: ${slug}`);
	return {
		slug,
		name: project.name,
		art: project.image,
		illustration: project.imageKind === 'illustration',
		timelineOnly: true,
		source: project.href
			? { label: project.repo ? 'Source code' : 'Project website', href: project.repo ?? project.href }
			: undefined,
	};
}

export const PROJECT_DETAILS: readonly ProjectDetail[] = [
	{
		...portfolio('lore'),
		intro: 'Lore lets an AI agent find a past decision and trace it back to the conversation.',
		tech: 'PostgreSQL · pgvector · MCP',
		heading: 'Why did the model miss the answer?',
		paragraphs: [
			'I traced 41 wrong answers to the original chats. In 35 cases, the model already had the right conversation.',
			'I kept retrieval fixed and changed how the model read the evidence. Accuracy rose from 80.0% to 93.8% without question labels.',
		],
		caption: 'LongMemEval-S · 500 questions. With question labels, accuracy reached 94.2%.',
	},
	{
		...portfolio('ios'),
		intro: 'I built an iPhone app around the CoreSpeed web chat.',
		tech: 'SwiftUI · TestFlight',
		heading: 'What happens when you tap Send?',
		paragraphs: [
			'The message moves to the top so the reply has room to appear. I kept the native text field so it moves with the keyboard.',
			'I tested the chat on my iPhone and cut the delay before streaming from 5.5 seconds to 0.65 seconds.',
		],
	},
	{
		...portfolio('billing'),
		intro: 'I built a wallet for each product so customers spend credits where they earned them.',
		tech: 'TypeScript · Cloudflare Workers · Stripe · ClickHouse',
		heading: 'What if a charge arrives twice?',
		paragraphs: [
			'I use the request ID to detect a retry. The balance and the ledger entry change in one transaction.',
			'I send usage events to ClickHouse separately. The wallet can finish a charge without waiting for analytics.',
		],
		caption: 'CoreSpeed demo · A receipt shows how each service used credits.',
	},
	{
		...portfolio('app-permissions'),
		intro: 'A user can let an agent read a Slack thread without giving it permission to reply.',
		tech: 'MCP · OAuth · Slack',
		heading: 'One connection, different tasks',
		paragraphs: [
			'The user connects Slack once. Each task can narrow the list of actions.',
			'I work on the gateway checks. An action must appear on both the connection and the task before the agent can run it.',
		],
		related: { label: 'Visit CoreSpeed', href: projectLink('CoreSpeed') },
	},
	{
		...portfolio('web-release'),
		intro: 'I proposed a release check that stops a deployment when a browser test fails.',
		tech: 'Browser testing · Release checks',
		heading: 'A sign-in test before release',
		paragraphs: [
			'After each merge, the tests sign in and follow a user’s path through the web app.',
			'If a step fails, the release waits while we check the app and the test.',
		],
	},
	{
		...portfolio('mac-review'),
		intro: 'I reviewed how people start and resume agent tasks on a Mac.',
		tech: 'macOS · Keyboard shortcuts · Menu bar',
		heading: 'A task from the keyboard',
		paragraphs: [
			'Press Option and Space, type a task, then press Return.',
			'The menu bar lets you return to a recent task. I reviewed both paths in the app design.',
		],
	},
	{
		...portfolio('fixo'),
		intro: 'Fixo turns a driver’s description of a problem into a repair order for an independent shop.',
		tech: 'TypeScript · PostgreSQL · Stripe',
		heading: 'Who approves the work?',
		paragraphs: [
			'Fixo drafts the estimate. Shop staff check the price and send it to the customer for approval.',
			'Fixo processed 500+ repair orders worth $100k a year.',
		],
		caption: 'Fixo demo · The job board shows repair orders at each stage.',
		related: { label: 'Visit Fixo', href: projectLink('Fixo') },
	},
	{
		...portfolio('buildlog'),
		intro: 'BuildLog turns GitHub activity into a draft post about what a team shipped.',
		tech: 'Next.js · Supabase · AI SDK',
		heading: 'From a release to a draft',
		paragraphs: [
			'BuildLog reads commits, pull requests and releases from the team’s repository.',
			'The team reviews the draft before publishing it on X, LinkedIn or Bluesky.',
		],
		related: { label: 'Visit BuildLog', href: projectLink('BuildLog') },
	},
	{
		...portfolio('zypher'),
		intro: 'I maintain an open-source framework that lets developers choose which tools an AI agent can use.',
		tech: 'TypeScript · MCP · Docker',
		heading: 'A tool call the user can stop',
		paragraphs: [
			'I built the MCP client and host. I kept tool discovery and server setup separate from the agent loop.',
			'I tested what happens when two approvals arrive together, a user cancels a task or a client disconnects.',
		],
		related: { label: 'Source code', href: projectLink('Zypher Agent', 'repo') },
	},
	{
		...portfolio('ordercue'),
		intro: 'OrderCue saves Amazon orders in the browser for reimbursement or resale.',
		tech: 'Browser extension · Local storage · MCP',
		heading: 'Review before sharing',
		paragraphs: [
			'You can check an order on your device before using its details in a Facebook Marketplace listing.',
			'Sync is optional. It gives agents access to a limited set of actions.',
		],
	},
	{
		...portfolio('deckspeed'),
		intro: 'DeckSpeed turned a prompt into slides that people could edit.',
		tech: 'React · Streaming · Tool approvals',
		heading: 'An approval step inside the chat',
		paragraphs: [
			'I built the chat and showed the details of each proposed action before the user approved it. I also added message recovery after a disconnect.',
			'DeckSpeed ranked first on Product Hunt on launch day and reached $120k+ in annual recurring revenue. The service closed in October 2026.',
		],
	},
	{
		...portfolio('ai-gateway'),
		intro: 'I built a gateway that let an app use several model providers through one API.',
		tech: 'Cloudflare Workers · HTTP · WebSockets',
		heading: 'One request, several formats',
		paragraphs: [
			'The gateway translated each request into the format the provider expected. It checked provider health and recorded usage by model.',
			'The code later became part of CoreSpeed.',
		],
	},
	{
		...portfolio('ag0'),
		intro: 'AG0 let people describe an agent and then edit it in their browser.',
		tech: 'Zypher · Sandboxes · Templates',
		heading: 'After the first draft',
		paragraphs: [
			'The workspace showed the generated files, skills and runtime. Users could edit each part directly.',
			'We later retired AG0.',
		],
	},
	{
		...timeline('corespeed'),
		intro: 'CoreSpeed gives AI agents access to apps and tools under the user’s control.',
		tech: 'Go · MCP · OAuth · Kubernetes',
		heading: 'Connecting each app once',
		paragraphs: [
			'I moved 17 integrations onto one OAuth implementation. Each provider specifies how to refresh a token and where to send requests.',
			'I also built the gateway that routes tool calls to hosted servers.',
		],
	},
	{
		...timeline('paas'),
		intro: 'CoreSpeed PaaS deployed agent applications from Git.',
		tech: 'Rust · Kubernetes · Git',
		heading: 'From source code to a running app',
		paragraphs: [
			'A Rust control plane managed deployments. Kubernetes ran the applications.',
		],
	},
	{
		...timeline('mcp'),
		intro: 'I built a gateway that routes MCP tool calls to hosted servers.',
		tech: 'Go · gRPC · Redis · Lua',
		heading: 'How the gateway limits traffic',
		paragraphs: [
			'I used Redis and Lua to check and update rate limits in one operation. Circuit breakers stopped repeated calls to failing services.',
			'I deployed the gateway on Kubernetes and traced requests with OpenTelemetry.',
		],
	},
	{
		...timeline('xclaw'),
		intro: 'xclaw packaged OpenClaw for a one-click deployment on Railway.',
		tech: 'OpenClaw · Railway',
		heading: 'What came with a deployment?',
		paragraphs: [
			'The package included a model gateway and reusable skills.',
			'Users could message the agent from several platforms.',
		],
	},
	{
		...timeline('sarea'),
		intro: 'Sarea ran agent tasks in the background on a Mac.',
		tech: 'macOS · AI Gateway',
		heading: 'What carried over to CoreSpeed?',
		paragraphs: [
			'The app needed a way to send model requests and keep track of usage.',
			'The billing and gateway work continued in CoreSpeed.',
		],
	},
	{
		...timeline('hive'),
		intro: 'Hive lets a team work with a coding agent in a shared workspace.',
		tech: 'Claude Code · Codex · Vercel Sandbox',
		heading: 'Where the code runs',
		paragraphs: [
			'Claude Code or Codex runs in a cloud sandbox. Teammates can guide the agent and review its changes together.',
			'The public demo is paused.',
		],
	},
	{
		...timeline('fpga-clock'),
		intro: 'A digital clock that runs on an FPGA.',
		tech: 'Verilog · FPGA',
		heading: 'Clock logic in hardware',
		paragraphs: [
			'I used Verilog to describe the clock’s functions. The FPGA runs that logic in hardware.',
		],
	},
	{
		...timeline('mini-ups'),
		intro: 'A small backup power supply for a Raspberry Pi or a low-power microcontroller.',
		tech: 'USB · Lithium battery · Raspberry Pi',
		heading: 'When USB power stops',
		paragraphs: [
			'A lithium battery provides backup power when the USB supply cuts out.',
		],
	},
];
