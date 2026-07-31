// Registry of public oss-codes source repositories. Add a new entry here and it shows up on the homepage.

export type ProjectStatus = 'live' | 'wip' | 'planned';

export interface Project {
	/** repo/dir name, rendered as ./name */
	name: string;
	/** one-line description */
	desc: string;
	/** short project category rendered in the card metadata */
	focus: string;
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
		name: 'flashvad',
		desc: 'Alpha causal streaming voice activity detection for low-latency browser, telephone, and AI calls.',
		focus: 'voice activity detection',
		repo: 'flashvad',
		live: 'https://flash.oss.codes',
		status: 'live',
		stack: 'py / c',
	},
	{
		name: 'voice-cost',
		desc: 'Open Voice AI pricing, SIP planning, latency benchmarks, country guidance, and local call diagnostics.',
		focus: 'voice AI infrastructure',
		repo: 'voice-cost',
		live: 'https://voice.oss.codes',
		status: 'live',
		stack: 'astro',
	},
	{
		name: 'ledry',
		desc: 'Local-first AI lead research through your browser, CLI, OpenTUI, and agent skills.',
		focus: 'lead research',
		repo: 'ledry',
		status: 'live',
		stack: 'ts',
	},
	{
		name: 'website',
		desc: 'The oss.codes community site, public project directory, and open-source engineering blog.',
		focus: 'community website',
		repo: 'website',
		live: 'https://oss.codes',
		status: 'live',
		stack: 'astro',
	},
	{
		name: 'grepdev',
		desc: 'Agent skill and standalone tool for evidence-based GitHub developer screening.',
		focus: 'developer screening',
		repo: 'grepdev',
		status: 'live',
		stack: 'py',
	},
];

export const stats = [
	{ val: String(projects.length), label: 'projects' },
	{ val: '∞', label: 'license' },
	{ val: 'MIT', label: 'everything' },
];
