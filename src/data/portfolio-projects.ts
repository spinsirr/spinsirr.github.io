import { PROJECTS } from '../consts';

const ink = '#152b49',
	paper = '#fff9e8',
	blue = '#315ec3',
	sky = '#91b9fb',
	red = '#fa692e',
	yellow = '#ffcc59',
	green = '#228779';
const rect = (x: number, y: number, w: number, h: number, c: string, rx = 3, s = ink) =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${s}"/>`;
const path = (p: string, c = 'none', s = ink) => `<path d="${p}" fill="${c}" stroke="${s}"/>`;
const circle = (x: number, y: number, radius: number, c: string, s = ink) =>
	`<circle cx="${x}" cy="${y}" r="${radius}" fill="${c}" stroke="${s}"/>`;
const label = (x: number, y: number, value: string, size = 11, c = ink) =>
	`<text x="${x}" y="${y}" stroke="none" fill="${c}" font-family="monospace" font-size="${size}" font-weight="bold">${value}</text>`;
const rotate = (a: number, x: number, y: number, body: string) => `<g transform="rotate(${a} ${x} ${y})">${body}</g>`;
const lift = (body: string) => `<g class="lift">${body}</g>`;
const check = (x: number, y: number) => circle(x, y, 13, green) + path(`M${x - 6} ${y}l4 5 8 -10`, 'none', paper);
const line = (x: number, y: number, w: number, c = ink) => rect(x, y, w, 3, c, 1, 'none');
const sheet = (x: number, y: number, w: number, h: number, c = paper) =>
	rect(x + 4, y + 5, w, h, ink, 5) + rect(x, y, w, h, c, 5);
const thread = (x: number, y: number, c: string) =>
	rect(x, y, 78, 23, paper, 6) + circle(x + 12, y + 11, 5, c) + line(x + 24, y + 7, 43) + line(x + 24, y + 13, 28, sky);
const cursor = (x: number, y: number, c: string) => path('M' + x + ' ' + y + 'l8 27 5 -9 10 12 6 -5 -11 -11 11 -3Z', c);
const terminal = (x: number, y: number, w: number, h: number, c: string) =>
	sheet(x, y, w, h, c) +
	path('M' + x + ' ' + (y + 15) + 'h' + w) +
	circle(x + 10, y + 8, 2, red) +
	circle(x + 18, y + 8, 2, yellow) +
	circle(x + 26, y + 8, 2, green);
const art = (background: string, svg: string) => ({ background, svg });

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
		art: art(
			'#dbe6fb',
			rotate(-8, 144, 74, sheet(85, 22, 112, 94, blue)) +
				sheet(96, 27, 106, 94) +
				thread(108, 37, red) +
				thread(108, 65, sky) +
				line(110, 99, 56) +
				line(110, 106, 36) +
				lift(
					rotate(
						-12,
						189,
						80,
						path('M201 96l19 27 10 -7 -22 -27Z', red) +
							circle(187, 73, 29, yellow) +
							circle(187, 73, 24, '#fff8de') +
							rect(166, 68, 42, 10, '#ffcf63', 1, 'none') +
							line(168, 62, 32) +
							line(168, 72, 39) +
							line(170, 82, 22),
					),
				),
		),
	},
	deckspeed: {
		name: 'DeckSpeed',
		summary: 'DeckSpeed turned prompts into editable slides. The service closed in October 2026.',
		detail: 'You could start with an outline, then edit each slide. DeckSpeed ranked first on Product Hunt on launch day.',
		source: {
			label: 'Launch announcement',
			href: 'https://www.einpresswire.com/article/841170290/corespeed-unveils-mission-to-redefine-ai-agent-deployment-with-agent-native-infrastructure',
		},
		art: art(
			'#ffdfc6',
			rotate(-12, 146, 73, sheet(74, 26, 120, 79, red)) +
				rotate(10, 168, 70, sheet(105, 26, 120, 79, yellow)) +
				sheet(90, 37, 122, 79) +
				line(101, 50, 43) +
				line(101, 58, 25, red) +
				circle(181, 62, 12, red, 'none') +
				path('M98 105V93L125 75 143 88 168 66 204 93V105Z', sky) +
				path('M98 105L124 89 144 96 181 79 204 94V105Z', blue) +
				lift(cursor(190, 89, yellow)),
		),
	},
	'app-permissions': {
		name: 'App permissions',
		summary: 'I work on task permissions. An agent can read a Slack thread without being able to reply.',
		detail:
			'A user connects Slack once. A task can narrow the list of actions. When an agent calls a tool, the gateway checks both lists.',
		source: { label: 'Slack permissions', href: '/blog/scoping-permissions-for-an-agent-task/' },
		art: art(
			'#d3ebe1',
			rotate(
				-6,
				142,
				72,
				sheet(83, 26, 130, 91) +
					label(96, 45, '# thread', 14) +
					line(95, 51, 100, green) +
					label(95, 74, 'Read', 15) +
					label(95, 101, 'Reply', 15) +
					check(169, 70) +
					circle(169, 96, 10, red) +
					path('M164 96h10', 'none', paper),
			) +
				lift(
					rotate(
						10,
						210,
						94,
						path('M198 84V72a12 12 0 0 1 24 0v12', 'none', ink) +
							rect(189, 82, 42, 33, yellow, 6) +
							circle(210, 96, 4, ink) +
							path('M210 97v9'),
					),
				),
		),
	},
	billing: {
		name: 'CoreSpeed Billing',
		summary: 'I built separate wallets so credits for one product stayed with that product.',
		detail:
			'I separated wallet balances from Stripe customer records. That let us grant credits without creating a Stripe customer. The billing service later became part of CoreSpeed.',
		source: { label: 'Billing and credits', href: 'https://corespeed.io/docs/billing' },
		art: art(
			'#f8e8b8',
			rotate(
				8,
				127,
				70,
				sheet(83, 32, 87, 84, green) +
					rect(93, 42, 65, 18, paper) +
					[0, 1, 2]
						.map((i) => [0, 1, 2].map((j) => rect(94 + 22 * i, 68 + 14 * j, 17, 10, i === 2 ? yellow : paper, 2)).join(''))
						.join(''),
			) +
				lift(
					rotate(
						-8,
						178,
						70,
						path('M147 17h73v104l-9 -7 -9 7 -9 -7 -10 7 -9 -7 -9 7 -9 -7 -9 7Z', paper) +
							label(156, 37, 'Usage', 14) +
							path('M156 44h54M156 88h54') +
							[55, 65, 75].map((y) => line(156, y, 29) + line(196, y, 14, green)).join('') +
							label(154, 104, 'Total') +
							check(208, 99),
					),
				),
		),
	},
	'ai-gateway': {
		name: 'AI Gateway',
		summary: 'One API sent requests to different model providers and tracked usage.',
		detail:
			'Each provider expected a different request format. The gateway translated the request and recorded usage. That code later became part of CoreSpeed.',
		source: { label: 'Project timeline', href: '/projects/timeline/' },
		art: art(
			'#dddafa',
			path('M90 73H146M147 73V35H207M147 73v36H207M147 72H207') +
				rect(62, 56, 52, 34, paper, 7) +
				label(72, 78, 'API', 16) +
				[35, 72, 109]
					.map((y, i) => rect(189, y - 13, 48, 26, [sky, yellow, '#aca2ed'][i], 6) + label(197, y + 4, 'LLM ' + (i + 1), 10))
					.join('') +
				circle(148, 73, 22, ink) +
				lift(circle(147, 70, 22, blue) + path('M134 79L160 61M148 60l13 0 -3 13', 'none', paper) + circle(175, 35, 6, red)),
		),
	},
	ag0: {
		name: 'AG0',
		summary: 'You could describe an agent, then edit its files and skills in a browser.',
		detail:
			'AG0 opened a workspace with the generated agent’s files and runtime. You could adjust the agent there. We later retired AG0.',
		source: { label: 'Project timeline', href: '/projects/timeline/' },
		art: art(
			'#fadcd7',
			terminal(76, 28, 143, 91, paper) +
				rect(84, 50, 44, 61, sky, 2) +
				label(90, 66, 'Files', 10) +
				line(91, 74, 26) +
				line(91, 82, 18) +
				line(91, 90, 22) +
				label(138, 63, 'Agent', 13) +
				line(138, 72, 55, red) +
				line(138, 81, 32) +
				line(138, 90, 46) +
				lift(rotate(7, 205, 93, sheet(176, 76, 60, 43, ink) + label(186, 103, '>_', 20, yellow))),
		),
	},
	fixo: {
		name: 'Fixo',
		summary: 'A repair shop can turn a customer’s description into a repair order.',
		detail: 'The shop reviews the estimate. The customer can approve the work and book a time.',
		source: { label: 'Estimates and approvals', href: 'https://fixo.ink/features/estimates' },
		art: art(
			'#d8ede2',
			rotate(
				7,
				175,
				74,
				sheet(146, 20, 73, 97, paper) +
					rect(164, 15, 38, 14, red) +
					[39, 49, 59, 69].map((y) => line(157, y, 48)).join('') +
					check(197, 94),
			) +
				path('M65 98V79L82 74 98 53H144L166 74 181 79V98Z', red) +
				path('M91 73l12 -14h36l16 14Z', sky) +
				path('M121 59V73M67 87h11M168 87h10') +
				[91, 153].map((x) => circle(x, 98, 13, ink) + circle(x, 98, 7, paper)).join('') +
				lift(
					rotate(
						32,
						92,
						73,
						path('M81 45Q68 30 84 20V34H96V20Q112 30 99 45L98 101Q90 113 82 101Z', yellow) + circle(90, 98, 3, paper),
					),
				),
		),
	},
	buildlog: {
		name: 'BuildLog',
		summary: 'BuildLog turns changes in a GitHub repo into a draft release post.',
		detail: 'The team can review the draft before posting to X, LinkedIn, or Bluesky.',
		source: { label: 'Source code', href: 'https://github.com/spinsirr/buildlog' },
		art: art(
			'#cde9df',
			path('M90 31V112M91 86Q119 85 119 63V46') +
				circle(90, 32, 8, paper) +
				circle(90, 67, 8, yellow) +
				circle(90, 109, 8, green) +
				circle(119, 46, 8, red) +
				path('M111 90h23l-6 -6m6 6 -6 6') +
				rotate(
					5,
					180,
					73,
					sheet(143, 23, 72, 95) +
						label(151, 43, 'Draft', 14) +
						line(152, 55, 54, green) +
						line(152, 65, 42) +
						line(152, 75, 46) +
						line(152, 85, 30),
				) +
				lift(
					rotate(
						34,
						207,
						84,
						rect(201, 46, 14, 62, yellow) + rect(201, 44, 14, 10, red) + path('M201 108l7 13 7 -13Z', paper),
					),
				),
		),
	},
	zypher: {
		name: 'Zypher Agent',
		summary: 'I maintain a TypeScript framework for building AI agents.',
		detail:
			'The framework gives a developer control over which tools an agent can call. I added support for custom headers with Cloudflare Gateway.',
		source: { label: 'Gateway contribution', href: 'https://github.com/corespeed-io/zypher-agent/pull/150' },
		art: art(
			'#dadffd',
			terminal(78, 27, 131, 87, blue) +
				label(90, 69, 'agent.run(', 15, paper) +
				label(103, 89, 'tools', 15, yellow) +
				label(90, 103, ')', 14, paper) +
				lift(rotate(10, 204, 94, sheet(181, 71, 47, 44, sky) + label(191, 101, 'TS', 20))),
		),
	},
	ordercue: {
		name: 'OrderCue',
		summary: 'A browser extension saves Amazon orders for reimbursement or resale.',
		detail: 'You can review the order details locally before using them in a resale listing.',
		source: { label: 'Source code', href: 'https://github.com/spinsirr/order-wizard' },
		art: art(
			'#fbd8d4',
			rotate(
				9,
				181,
				65,
				sheet(152, 18, 66, 89) +
					label(161, 37, 'Order', 13) +
					line(161, 47, 45) +
					line(161, 56, 33) +
					[0, 4, 12, 17, 23, 28, 32, 39].map((i) => rect(161 + i, 69, 2, 18, ink, 0, 'none')).join(''),
			) +
				path('M78 63L123 45 174 61V108L126 126 78 109Z', '#e9a25d') +
				path('M78 63L126 79 174 61M126 79V126M97 55L147 71V89L157 85V67L109 51Z', paper) +
				lift(check(196, 97)),
		),
	},
	'mac-review': {
		name: 'Mac app design review',
		summary: 'I reviewed the Mac app design, including how people start a task from the keyboard.',
		detail: 'Press Option and Space, type a task, then press Return. You can pick up a recent task from the menu bar.',
		source: null,
		art: art(
			'#f8e4c0',
			sheet(77, 24, 146, 88, blue) +
				path('M63 111h174l-9 10H72Z', paper) +
				circle(187, 48, 12, red) +
				path('M80 96l42-38 35 29 24-20 39 29v12H80Z', sky) +
				lift(
					sheet(67, 53, 166, 34) +
						label(79, 74, 'New task', 14) +
						rect(199, 60, 25, 20, yellow) +
						path('M216 66v7h-11l4-4m-4 4 4 4'),
				),
		),
	},
	ios: {
		name: 'CoreSpeed for iOS',
		summary: 'I helped design how messages move when you tap Send and tested the chat on my iPhone.',
		detail:
			'Your message slides to the top, leaving room for the reply. I chose to keep the native text field so it moves with the keyboard.',
		source: null,
		art: art(
			'#e3ddfa',
			sheet(113, 12, 73, 119, ink) +
				rect(117, 16, 65, 110, paper, 8) +
				line(140, 21, 19) +
				rect(121, 93, 57, 26, sky) +
				[0, 1, 2].map((i) => line(126, 98 + i * 7, 45, paper)).join('') +
				rect(122, 74, 55, 14, paper, 6) +
				circle(169, 81, 5, red) +
				lift(rotate(-5, 150, 45, thread(92, 32, blue) + thread(143, 51, red))),
		),
	},
	'web-release': {
		name: 'Web release checks',
		summary: 'I proposed blocking releases when a browser test fails.',
		detail:
			'Our tests sign in and walk through the web app after each merge. If a step fails, the release waits while we check the app and the test.',
		source: null,
		art: art(
			'#d9eee7',
			terminal(82, 23, 136, 97, paper) +
				[0, 1, 2]
					.map(
						(i) =>
							rect(95, 48 + i * 22, 13, 13, green) +
							path('M97 ' + (54 + i * 22) + 'l4 4 6-8', 'none', paper) +
							line(117, 53 + i * 22, 54, blue),
					)
					.join('') +
				lift(rotate(8, 195, 85, circle(195, 85, 27, yellow) + path('M180 85l11 11 19-23'))),
		),
	},
} as const;

export type PortfolioProjectId = keyof typeof PORTFOLIO_PROJECTS;

export function projectLink(name: string, key: 'href' | 'repo' = 'href') {
	const link = PROJECTS.find((project) => project.name === name)?.[key];
	if (!link) throw new Error(`Missing ${key} for project ${name}`);
	return link;
}
