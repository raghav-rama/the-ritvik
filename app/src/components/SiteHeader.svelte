<script lang="ts">
	import { page } from '$app/state';
	import { site } from '$lib/content/site';
	import ButtonLink from './ButtonLink.svelte';

	const links = site.nav.filter((link) => !('footerOnly' in link));

	let open = $state(false);

	function isCurrent(href: string): boolean {
		return !href.includes('#') && page.url.pathname.startsWith(href);
	}

	function close() {
		open = false;
	}
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && close()} />

<header class="header">
	<div class="header__inner site-container">
		<a class="header__brand" href="/" onclick={close}>{site.brand.name}</a>

		<nav class="header__nav" aria-label="Main">
			<ul id="site-nav" class="header__links" class:open>
				{#each links as link (link.href)}
					<li>
						<a
							class="header__link"
							href={link.href}
							aria-current={isCurrent(link.href) ? 'page' : undefined}
							onclick={close}>{link.label}</a
						>
					</li>
				{/each}
			</ul>
		</nav>

		<ButtonLink href={site.contact.bookingUrl} size="sm">Book a call</ButtonLink>

		<button
			class="header__toggle"
			type="button"
			aria-expanded={open}
			aria-controls="site-nav"
			onclick={() => (open = !open)}
		>
			<span class="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
			<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
				{#if open}
					<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" fill="none" />
				{:else}
					<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" fill="none" />
				{/if}
			</svg>
		</button>
	</div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 20;
		background: var(--white);
		border-bottom: 1px solid var(--gray-200);
	}

	.header__inner {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: var(--header-height);
	}

	.header__brand {
		margin-right: auto;
		font-weight: 800;
		font-size: var(--font-size-3);
		letter-spacing: -0.02em;
		color: var(--black);
		text-decoration: none;
	}

	.header__toggle {
		display: inline-grid;
		place-items: center;
		width: 40px;
		height: 40px;
		padding: 0;
		border: 1px solid var(--gray-200);
		border-radius: var(--radius-md);
		background: var(--white);
		color: var(--black);
		cursor: pointer;
	}

	/* Mobile: links drop down below the bar when the menu is open. */
	.header__links {
		display: none;
		list-style: none;
		margin: 0;
		padding: var(--space-2) var(--gutter) var(--space-4);
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		background: var(--white);
		border-bottom: 1px solid var(--gray-200);
		box-shadow: 0 12px 24px rgb(16 17 18 / 0.08);
	}

	.header__links.open {
		display: block;
	}

	.header__link {
		display: block;
		padding: var(--space-3) 0;
		font-weight: 700;
		font-size: var(--font-size-3);
		color: var(--black);
		text-decoration: none;
	}

	.header__link[aria-current='page'] {
		color: var(--accent-ink);
	}

	@media (min-width: 760px) {
		.header__toggle {
			display: none;
		}

		.header__nav {
			margin-right: var(--space-2);
		}

		.header__links {
			display: flex;
			gap: var(--space-5);
			position: static;
			padding: 0;
			border: 0;
			box-shadow: none;
			background: none;
		}

		.header__link {
			padding: var(--space-2) 0;
			font-size: var(--font-size-2);
			font-weight: 500;
		}

		.header__link:hover {
			color: var(--accent-ink);
		}
	}
</style>
