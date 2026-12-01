<script lang="ts">
	import { site } from '$lib/content/site';
	import { contactPath } from '$lib/urls';
	import ButtonLink from './ButtonLink.svelte';
</script>

<footer class="footer">
	<div class="site-container">
		<div class="footer__top">
			<div class="footer__intro">
				<p class="footer__brand">{site.brand.name}</p>
				<p class="footer__tagline">{site.brand.tagline}</p>
				<p class="footer__tagline">{site.brand.businessIdentity}</p>
				<ButtonLink href={site.contact.bookingUrl} size="sm">Book a call</ButtonLink>
			</div>

			<nav aria-label="Footer">
				<h2 class="footer__heading">Site</h2>
				<ul class="footer__list">
					{#each site.nav as link (link.href)}
						<li><a href={link.href}>{link.label}</a></li>
					{/each}
				</ul>
			</nav>

			<div>
				<h2 class="footer__heading">Elsewhere</h2>
				<ul class="footer__list">
					{#each site.socials as social (social.href)}
						<li>
							<a href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a>
						</li>
					{/each}
					<li><a href="mailto:{site.contact.email}">{site.contact.email}</a></li>
				</ul>
			</div>
		</div>

		<p class="footer__credit">
			Made with <svg
				data-sanity-icon="heart-filled"
				width="1em"
				height="1em"
				viewBox="0 0 25 25"
				fill="none"
				aria-label="love"
				role="img"
				xmlns="http://www.w3.org/2000/svg"
				><path
					d="M17 16C15.8 17.3235 12.5 20.5 12.5 20.5C12.5 20.5 9.2 17.3235 8 16C5.2 12.9118 4.5 11.7059 4.5 9.5C4.5 7.29412 6.1 5.5 8.5 5.5C10.5 5.5 11.7 6.82353 12.5 8.14706C13.3 6.82353 14.5 5.5 16.5 5.5C18.9 5.5 20.5 7.29412 20.5 9.5C20.5 11.7059 19.8 12.9118 17 16Z"
					fill="currentColor"
					stroke="currentColor"
					stroke-width="1.2"
				/></svg
			>
			by <a href={contactPath}>Ritvik</a>
			<a
				title="Source code on GitHub"
				class="footer__source"
				href="https://github.com/raghav-rama/the-ritvik"
				target="_blank"
				rel="noopener noreferrer"
			>
				<svg
					width="1em"
					height="1em"
					viewBox="0 0 98 96"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
					><path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
						fill="#24292f"
					/></svg
				>
				<span class="visually-hidden">Source code on GitHub</span>
			</a>
		</p>
	</div>
</footer>

<style>
	.footer {
		margin-top: var(--space-7);
		padding: var(--space-6) 0 var(--space-4);
		border-top: 1px solid var(--gray-200);
		background: var(--gray-100);
	}

	.footer__top {
		display: grid;
		gap: var(--space-5);
	}

	.footer__brand {
		margin: 0 0 var(--space-2);
		font-weight: 800;
		font-size: var(--font-size-4);
	}

	.footer__tagline {
		margin: 0 0 var(--space-4);
		max-width: 34ch;
		color: var(--gray-600);
		line-height: 1.5;
	}

	.footer__heading {
		margin: 0 0 var(--space-3);
		font-size: var(--font-size-0);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--gray-600);
	}

	.footer__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-2);
	}

	.footer__list a {
		color: var(--black);
		text-decoration: none;
		overflow-wrap: anywhere;
	}

	.footer__list a:hover {
		color: var(--accent-ink);
		text-decoration: underline;
	}

	.footer__credit {
		display: flex;
		align-items: center;
		gap: 4px;
		margin: var(--space-6) 0 0;
		font-size: var(--font-size-1);
		color: var(--gray-600);
	}

	.footer__credit a {
		color: inherit;
	}

	.footer__source {
		display: inline-flex;
		margin-left: var(--space-1);
	}

	@media (min-width: 760px) {
		.footer__top {
			grid-template-columns: 2fr 1fr 1fr;
		}
	}
</style>
