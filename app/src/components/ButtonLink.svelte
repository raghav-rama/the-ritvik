<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	type Props = HTMLAnchorAttributes & {
		href: string;
		variant?: 'primary' | 'secondary';
		size?: 'sm' | 'md';
		children: Snippet;
	};

	let { href, variant = 'primary', size = 'md', children, ...rest }: Props = $props();

	// Off-site links (e.g. Calendly) open in a new tab; mailto: and internal links don't.
	const external = $derived(/^https?:\/\//.test(href));
</script>

<a
	{href}
	class="button button--{variant} button--{size}"
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
	{...rest}
>
	{@render children()}
</a>

<style>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		border-radius: 999px;
		border: 2px solid var(--black);
		font-family: var(--font-family-sans), sans-serif;
		font-weight: 700;
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color 150ms ease,
			color 150ms ease,
			transform 150ms ease;
	}

	.button:focus-visible {
		outline: 3px solid var(--blue-600);
		outline-offset: 3px;
	}

	.button:active {
		transform: translateY(1px);
	}

	.button--md {
		padding: 12px 22px;
		font-size: var(--font-size-2);
		line-height: 1.2;
	}

	.button--sm {
		padding: 7px 14px;
		font-size: var(--font-size-1);
		line-height: 1.2;
	}

	.button--primary {
		background: var(--accent);
		color: var(--black);
	}

	.button--primary:hover {
		background: var(--black);
		color: var(--white);
	}

	.button--secondary {
		background: transparent;
		color: var(--black);
	}

	.button--secondary:hover {
		background: var(--black);
		color: var(--white);
	}
</style>
