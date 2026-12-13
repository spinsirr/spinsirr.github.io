import { PROJECTS } from '../consts';

export const PORTFOLIO_PROJECTS = [
	{
		name: 'CoreSpeed',
		summary: "I work on the part that checks whether an agent can call an app.",
		background: '#dfe9ff',
		stroke: '#2152bd',
		shape: 'ellipse',
	},
	{
		name: 'Fixo',
		summary: "Fixo helps independent repair shops turn a customer’s description into a repair order.",
		background: '#ffe1ca',
		stroke: '#cf4b1f',
		shape: 'square',
	},
	{
		name: 'BuildLog',
		summary: "BuildLog writes a first draft of a release post from the changes in a GitHub repo.",
		background: '#d4eee5',
		stroke: '#156357',
		shape: 'stack',
	},
	{
		name: 'Zypher Agent',
		summary: "I maintain this TypeScript framework for building AI agents.",
		background: '#e6e1ff',
		stroke: '#5746ae',
		shape: 'ellipse',
	},
	{
		name: 'Hive',
		summary: "Teammates can review an agent’s edits as it works. The public demo is paused.",
		background: '#ffebbf',
		stroke: '#9b5f1d',
		shape: 'square',
	},
	{
		name: 'OrderCue',
		summary: "A browser extension that saves Amazon order details for reimbursement or resale.",
		background: '#ffdfe1',
		stroke: '#a8324a',
		shape: 'stack',
	},
	{
		name: 'FPGA Clock',
		summary: "I wrote the clock in Verilog and ran it on an FPGA.",
		background: '#dce5f2',
		stroke: '#334463',
		shape: 'ellipse',
	},
] as const;

export function projectLink(name: string, key: 'href' | 'repo' = 'href') {
	const link = PROJECTS.find((project) => project.name === name)?.[key];
	if (!link) throw new Error(`Missing ${key} for project ${name}`);
	return link;
}
