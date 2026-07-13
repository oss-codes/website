// Registry of open-source rebuilds. Add a new entry here and it shows up on the homepage.

export type ProjectStatus = 'live' | 'wip' | 'planned';

export interface Project {
	/** repo/dir name, rendered as ./name */
	name: string;
	/** one-line description */
	desc: string;
	/** the original product this is an open rebuild of */
	cloneOf: string;
	/** github repo slug under the oss-codes org */
	repo: string;
	/** live url, if any */
	live?: string;
	status: ProjectStatus;
	/** short language / stack tag, e.g. "ts" */
	stack?: string;
}

export const projects: Project[] = [
	{
		name: 'ledry',
		desc: 'Local-first AI lead research through your browser, CLI, OpenTUI, and agent skills.',
		cloneOf: 'ledry',
		repo: 'ledry',
		live: 'https://github.com/oss-codes/ledry',
		status: 'live',
		stack: 'ts',
	},
	{
		name: 'agentcase',
		desc: 'AI agent case management — build, deploy and track intelligent agents end-to-end.',
		cloneOf: 'agentcase.dev',
		repo: 'agentcase',
		live: 'https://agentcase.dev',
		status: 'wip',
		stack: 'ts',
	},
	{
		name: 'agentads',
		desc: 'AI-native advertising platform. Self-serve, agent-driven ad placement without the black box.',
		cloneOf: 'agentads.xyz',
		repo: 'agentads',
		live: 'https://agentads.xyz',
		status: 'wip',
		stack: 'ts',
	},
	{
		name: 'krexa',
		desc: 'Fully transparent, community-auditable alternative to the original krexa.',
		cloneOf: 'krexa.xyz',
		repo: 'krexa',
		live: 'https://www.krexa.xyz',
		status: 'wip',
		stack: 'ts',
	},
	{
		name: 'stablegiftcards',
		desc: 'Crypto-native gift card infrastructure. Self-host your own platform, no vendor lock-in.',
		cloneOf: 'stablegiftcards.dev',
		repo: 'stablegiftcards',
		live: 'https://stablegiftcards.dev',
		status: 'wip',
		stack: 'ts',
	},
	{
		name: 'save.design',
		desc: 'Open design analyzer — paste any URL and get an instant, transparent design audit. No paywall.',
		cloneOf: 'save.design/analyze',
		repo: 'save-design',
		live: 'https://save.design/analyze',
		status: 'wip',
		stack: 'ts',
	},
	{
		name: 'postalform',
		desc: 'Dead-simple form backend. No database setup. Deploy anywhere, own your submissions.',
		cloneOf: 'postalform.com',
		repo: 'postalform',
		live: 'https://postalform.com',
		status: 'wip',
		stack: 'go',
	},
];

export const stats = [
	{ val: String(projects.length), label: 'projects' },
	{ val: '∞', label: 'license' },
	{ val: 'MIT', label: 'everything' },
];
