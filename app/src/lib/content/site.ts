/**
 * Single source of truth for the consultancy copy.
 *
 * The home page, contact page, header and footer read their copy from here, so
 * rebranding from a personal brand ("I") to a studio ("we") means editing this
 * file. The blog keeps its own name ("The Ritvik Blog") and the footer credit
 * ("Made with ♥ by Ritvik") stays personal on purpose.
 *
 * Copy sourcing: roles, metrics and stack come from Ritvik's CV (Applied AI CV,
 * Aug 2026), LinkedIn, GitHub and the companies' own sites; Ritvik approved the
 * copy on 2026-12-01.
 */

import { blogPath, contactPath, siteUrl } from '$lib/urls';

export interface NavLink {
	href: string;
	label: string;
	/** Shown in the footer only, not the header. */
	footerOnly?: boolean;
}

export interface SectionCopy {
	eyebrow: string;
	title: string;
	lede?: string;
}

export interface Social {
	label: string;
	href: string;
	/** Iconify icon id, used on /contact only. */
	icon: string;
}

export interface Service {
	id: string;
	title: string;
	summary: string;
	points: string[];
}

export interface WorkItem {
	company: string;
	url: string;
	logo: {
		src: string;
		/** Intrinsic size, so the image reserves its space before it loads. */
		width: number;
		height: number;
		/** Wordmark logos already spell the company name; icon-only logos get the name beside them. */
		includesName: boolean;
	};
	/** One line on what I did there. */
	line: string;
}

export interface EngagementModel {
	title: string;
	summary: string;
	bestFor: string;
}

export interface Principle {
	title: string;
	body: string;
}

export const site = {
	brand: {
		name: 'Ritvik Singh',
		role: 'Full-stack & AI engineer',
		tagline: 'Production AI and full-stack engineering for agencies and product teams.',
		businessIdentity:
			'theritvik.in is a sole proprietorship operated by Ritvik Singh in Bengaluru, Karnataka, India.'
	},
	siteUrl,
	ogImage: `${siteUrl}/banner.png`,
	twitterHandle: '@TheRitvikS',

	nav: [
		{ href: '/#services', label: 'Services' },
		{ href: '/#work', label: 'Work' },
		{ href: '/#how', label: 'How I work', footerOnly: true },
		{ href: blogPath, label: 'Blog' },
		{ href: contactPath, label: 'Contact' }
	] satisfies NavLink[],

	seo: {
		homeTitle: 'Ritvik Singh · Contract Full-Stack & AI Engineer for Agencies',
		homeDescription:
			'Contract full-stack and AI engineer for agencies and product teams: websites, web apps, APIs, Web3 and production AI agents, built in your stack and process.'
	},

	contact: {
		email: 'hi@theritvik.in',
		bookingUrl: 'https://calendly.com/ritvik-bio/30min'
	},

	socials: [
		{ label: 'GitHub', href: 'https://github.com/raghav-rama', icon: 'line-md:github-loop' },
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/ritviksingh258',
			icon: 'line-md:linkedin'
		},
		{
			label: 'X (formerly Twitter)',
			href: 'https://x.com/TheRitvikS',
			icon: 'line-md:twitter-x'
		},
		{ label: 'Telegram', href: 'https://t.me/TheRitvikS', icon: 'line-md:telegram' },
		{ label: 'YouTube', href: 'https://www.youtube.com/@hackerboy5328', icon: 'line-md:youtube' }
	] satisfies Social[],

	/** Extra profiles for structured data only (not shown as links). */
	researchProfiles: ['https://orcid.org/0009-0003-6612-6685'],

	hero: {
		eyebrow: 'Senior contract engineer for agencies & product teams',
		// U+2011 non-breaking hyphen keeps "full-stack" on one line in the big headline.
		title: 'Production AI and full‑stack engineering, inside your team.',
		lede: "I'm Ritvik, an engineer in Bengaluru who ships AI agents, web apps and APIs that real users depend on. Agencies and product teams bring me in to build in their stack, their repo and their process."
	},

	/** Section headings and connective copy for the home page. */
	sections: {
		services: {
			eyebrow: 'Services',
			title: 'What I build',
			lede: 'From a landing page to a production AI agent, scoped to what your team needs.'
		},
		work: {
			eyebrow: 'Work',
			title: "Teams I've built with",
			lede: 'Production systems with real users, not side projects.'
		},
		how: {
			eyebrow: 'Engagement',
			title: 'How I work with your team',
			lede: "Pick the shape that fits. Pricing depends on scope, so let's talk."
		},
		stack: { eyebrow: 'Stack', title: 'Tools I work with' },
		cta: {
			eyebrow: 'Next step',
			title: 'Need another senior engineer on your project?',
			lede: "Tell me about the project and your team. In 30 minutes we'll know whether I'm the right fit."
		}
	} satisfies Record<string, SectionCopy>,

	/** Last card in the services grid, for visitors whose need isn't listed. */
	servicesFallback: {
		title: 'Not sure what you need?',
		body: "Tell me about the project and I'll tell you honestly whether I'm the right fit."
	},

	contactPage: {
		eyebrow: 'Contact',
		title: "Let's talk about your project.",
		lede: "The fastest way to reach me is a 30-minute call. Prefer writing? Email me or message me on any of the platforms below. I'm always open to discussions and collaborations.",
		elsewhere: 'Or find me on'
	},

	services: [
		{
			id: 'websites',
			title: 'Websites & landing pages',
			summary:
				'Fast, accessible marketing sites and landing pages on a headless CMS, so your client can edit content without a developer.',
			points: [
				'SvelteKit sites with a headless CMS such as Sanity',
				'SEO, Open Graph and structured data',
				'Performance and Core Web Vitals'
			]
		},
		{
			id: 'full-stack',
			title: 'Full-stack web apps & MVPs',
			summary:
				'Product features end to end, from UI and API to database, auth and deployment, shipped in small pull requests your team can review.',
			points: [
				'MVPs, dashboards and internal tools',
				'Auth, real-time updates and admin panels',
				'CI/CD with GitHub Actions, deploys to AWS or Vercel'
			]
		},
		{
			id: 'backend',
			title: 'Backend, APIs & integrations',
			summary:
				'Services and data models that stay maintainable after handoff, plus the integrations your product depends on.',
			points: [
				'FastAPI and TypeScript services, REST APIs and webhooks',
				'Supabase/PostgreSQL and Redis',
				'Streaming (SSE), OAuth 2.0 and third-party APIs'
			]
		},
		{
			id: 'web3',
			title: 'Web3 & blockchain',
			summary:
				'Protocol and dApp work, from on-chain programs to the wallet-connected frontends people use.',
			points: [
				'Solana programs in Rust',
				'Wallet connection and dApp frontends',
				'Protocol research and design reviews'
			]
		},
		{
			id: 'ai',
			title: 'AI agents & LLM features',
			summary:
				'AI features that hold up in production, not just in a demo: tool calling, streaming, evaluation and observability.',
			points: [
				'Conversational agents with dynamic tool calling and MCP',
				'Eval harnesses with golden datasets and LLM-as-judge',
				'Retrieval (RAG) over your documents and data'
			]
		}
	] satisfies Service[],

	// Logos are the companies' own, from their websites (static/logos/).
	work: [
		{
			company: 'BIO',
			url: 'https://www.bio.xyz',
			logo: { src: '/logos/bio.svg', width: 122, height: 36, includesName: true },
			line: "Building the production AI agents behind BIOS, BIO's AI research platform for scientists."
		},
		{
			company: 'Truffles AI',
			url: 'https://truffles.ai',
			logo: { src: '/logos/truffles.png', width: 111, height: 106, includesName: false },
			line: "Shipped AI agents that cut lenders' document review from hours to minutes."
		}
	] satisfies WorkItem[],

	engagementModels: [
		{
			title: 'Contract',
			summary:
				'Hourly or part-time capacity for a sprint, a feature or a deadline, scoped week to week.',
			bestFor: 'Agencies with a spike in client work'
		},
		{
			title: 'Monthly retainer',
			summary:
				'A reserved block of hours every month for ongoing product work, with a predictable invoice.',
			bestFor: 'Teams with a steady roadmap'
		},
		{
			title: 'Fixed-scope project',
			summary: 'An agreed deliverable, timeline and price, set before work starts.',
			bestFor: 'Well-defined builds like a website or an MVP'
		}
	] satisfies EngagementModel[],

	principles: [
		{
			title: 'Your stack, your process',
			body: 'I work in your repo, your tools and your sprint rhythm (GitHub, Linear or Jira, Slack) instead of asking you to adopt mine.'
		},
		{
			title: 'White-label friendly',
			body: "Happy to work under your agency's brand, directly with your client. NDAs on request."
		},
		{
			title: 'Async by default',
			body: 'Written updates every working day, small pull requests, and decisions written down where your team can find them.'
		},
		{
			// 7:00–24:00 IST = 01:30–18:30 UTC.
			title: 'Overlap with your hours',
			body: "Available 7 am to midnight IST (UTC+5:30). That's the full UK and European working day, and US mornings until about 1:30 pm Eastern."
		},
		{
			title: 'Tested, observable, handed off',
			body: 'Automated tests, CI and logging from day one, plus the docs your team needs to own the code after I roll off.'
		}
	] satisfies Principle[],

	techStack: [
		'Python',
		'TypeScript',
		'FastAPI',
		'Svelte & SvelteKit',
		'Supabase / PostgreSQL',
		'Redis',
		'AWS',
		'Docker',
		'Kubernetes',
		'Terraform',
		'GitHub Actions',
		'MCP & LLM agents',
		'Rust',
		'Solana',
		'Sanity'
	]
} as const;
