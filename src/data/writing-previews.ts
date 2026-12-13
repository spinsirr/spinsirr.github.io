export const WRITING_TOPICS = ['All', 'Memory', 'Agents', 'Engineering'] as const;

type Topic = Lowercase<(typeof WRITING_TOPICS)[number]>;

interface WritingPreview {
	title: string;
	summary: string;
	topic: Exclude<Topic, 'all'>;
}

export const WRITING_PREVIEWS: Readonly<Partial<Record<string, WritingPreview>>> = {
	'scoping-permissions-for-an-agent-task': {
		title: "What an agent needs to read a Slack thread",
		summary: "I might ask an agent to catch me up on a Slack thread. It needs to read the messages. I can leave out the permission to reply.",
		topic: 'agents',
	},
	'when-reading-the-source-makes-memory-less-careful': {
		title: "Why Lore doesn’t reread every chat",
		summary: "I thought reading the original chat would help. It fixed 38 wrong answers, but the model also missed 12 questions it had answered correctly before.",
		topic: 'memory',
	},
	'reading-the-source-behind-a-memory': {
		title: "Our first attempt at searching old conversations",
		summary: "We tried keyword search in the original chats. It found evidence for only 85 of 500 questions because every content word had to appear in the same passage.",
		topic: 'memory',
	},
	'making-a-devbox-my-development-machine': {
		title: "I stopped syncing code between my Mac and my Linux box",
		summary: "I had two copies of the project on different branches, both with uncommitted changes. I kept having to check which copy I was editing.",
		topic: 'engineering',
	},
	'a-headless-devbox-still-needs-a-browser': {
		title: "Opening a browser from a remote shell",
		summary: "I have a small script on my Linux box that opens URLs. I had to account for a case where the system sends the URL right back to the script.",
		topic: 'engineering',
	},
	'how-lore-restored-indexed-search-under-rls': {
		title: "Getting Postgres to use Lore’s search index",
		summary: "We already had an index. Postgres could still scan the text one piece at a time. In a local test, the fix cut median search time from 10.7 seconds to 128 milliseconds.",
		topic: 'memory',
	},
	'turning-an-idle-laptop-into-a-devbox': {
		title: "My spare laptop runs Linux now",
		summary: "I wanted coding jobs to keep running when I closed my MacBook. The spare laptop sits with its lid shut, and I connect over SSH.",
		topic: 'engineering',
	},
	'reducing-lore-database-round-trips': {
		title: "Fewer trips to Postgres for a single memory",
		summary: "A typical read in Lore used to wait on the database 11 or 12 times. We started sending independent queries together.",
		topic: 'memory',
	},
	'why-agents-make-stale-comments-expensive': {
		title: "The file paths in our comments",
		summary: "We moved some code out of our API routes. The change touched 83 files, but only 10 contained the logic. Most of the other edits fixed paths in comments and docs.",
		topic: 'agents',
	},
	'adding-writable-links-to-lore-memory-graph': {
		title: "Linking two notes in Lore",
		summary: "For a while, you could import a link between two memories but couldn’t add one yourself. We had to check access to both memories before saving a link.",
		topic: 'memory',
	},
	'why-we-do-not-extract-facts-by-default': {
		title: "What we lost when we shortened our chat history",
		summary: "We turned each conversation into a list of facts. The model had about a tenth as much to read. Its accuracy fell by 6.4 percentage points.",
		topic: 'memory',
	},
	'the-fetch-call-that-never-left-the-browser': {
		title: "The request that never left the browser",
		summary: "The Lore dashboard offered to create a workspace even though several already existed. The network tab was empty. Our SDK failed before the browser could send anything.",
		topic: 'engineering',
	},
	'how-we-took-longmemeval-from-80-to-94-without-touching-retrieval': {
		title: "Two evenings with LongMemEval",
		summary: "Lore got 400 of 500 questions right on the first run and 471 on the last. We used the same search code both times.",
		topic: 'memory',
	},
	'we-retrieved-the-memory-then-dropped-the-answer': {
		title: "We were counting the wrong thing in our search test",
		summary: "We counted a hit when Lore found the right conversation. Sometimes we cut out the sentence with the answer before the model ever saw it.",
		topic: 'memory',
	},
	'the-setup-tax': {
		title: "Connecting an agent to an app after the demo",
		summary: "I used an early version of Fixo to explain the parts I kept rebuilding for each app, from renewing access to handling missed updates.",
		topic: 'agents',
	},
	'building-ai-products-fast': {
		title: "The tools I used for BuildLog and the first version of Fixo",
		summary: "I used Next.js for both projects. BuildLog ran as a web app. For Fixo, I put the agent behind a separate API.",
		topic: 'agents',
	},
	'rebooting': {
		title: "I used to write about LeetCode here",
		summary: "As a student, I posted JavaScript tutorials and solutions to coding problems. By the time I rebuilt this site, I was working on billing and app integrations at CoreSpeed.",
		topic: 'engineering',
	},
	'claude-max-gateway': {
		title: "A small gateway for Claude Max",
		summary: "The gateway accepts requests from the OpenAI and Anthropic SDKs and passes them to Claude Code. That lets existing apps keep the client code they already use.",
		topic: 'agents',
	},
};
