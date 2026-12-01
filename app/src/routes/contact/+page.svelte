<script lang="ts">
	import type { PageProps } from './$types';
	import ContactCard from '@/components/ContactCard.svelte';
	import ButtonLink from '@/components/ButtonLink.svelte';
	import { site } from '$lib/content/site';
	import { absoluteUrl, contactPath } from '$lib/urls';
	import { jsonLdScript, personSchema } from '$lib/seo';

	const { data }: PageProps = $props();
	const metadata = $derived(data.metadata);
	const url = absoluteUrl(contactPath);
	const copy = site.contactPage;

	const cards = [
		...site.socials.map(({ href, icon, label }) => ({ href, icon, title: label })),
		{ href: `mailto:${site.contact.email}`, icon: 'line-md:email', title: 'Email' }
	];
</script>

<section class="contact" aria-labelledby="contact-title">
	<p class="contact__eyebrow">{copy.eyebrow}</p>
	<h1 id="contact-title" class="contact__title">{copy.title}</h1>
	<p class="contact__lede">{copy.lede}</p>

	<div class="contact__actions">
		<ButtonLink href={site.contact.bookingUrl}>Book a 30-min call</ButtonLink>
		<ButtonLink href="mailto:{site.contact.email}" variant="secondary">
			Email {site.contact.email}
		</ButtonLink>
	</div>

	<h2 class="contact__subtitle">{copy.elsewhere}</h2>
	<div class="cards-container">
		{#each cards as card (card.href)}
			<ContactCard {...card} />
		{/each}
	</div>

	<div class="ps-container">
		<h2 class="ps-container__title">P.S. Some embarrassing facts about me:</h2>
		<ul class="ps-container__facts">
			<li>My reddit karma is sub zero 😭</li>
			<li>I don't have an instagram account 🤷‍♂️</li>
		</ul>
	</div>
</section>

<svelte:head>
	<title>{metadata.title}</title>
	<meta name="description" content={metadata.description} />
	<link rel="canonical" href={url} />
	<meta property="og:image" content={metadata.image} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:site_name" content={site.brand.name} />
	<meta property="og:title" content={metadata.title} />
	<meta property="og:description" content={metadata.description} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={metadata.title} />
	<meta name="twitter:description" content={metadata.description} />
	<meta name="twitter:image" content={metadata.image} />

	{@html jsonLdScript({ '@type': 'ContactPage', url, about: personSchema() })}
</svelte:head>

<style>
	.contact {
		max-width: var(--max-width-1);
		margin: 0 auto;
		padding: var(--space-6) 0 0;
	}

	.contact__eyebrow {
		margin: 0 0 var(--space-3);
		font-family: var(--font-family-mono), monospace;
		font-size: var(--font-size-0);
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	.contact__title {
		margin: 0 0 var(--space-4);
		font-size: clamp(2rem, 5vw, 3rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
		font-weight: 800;
	}

	.contact__lede {
		margin: 0 0 var(--space-5);
		font-size: var(--font-size-3);
		line-height: 1.6;
		color: var(--gray-700);
	}

	.contact__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-bottom: var(--space-6);
	}

	.contact__subtitle {
		margin: 0 0 var(--space-3);
		font-size: var(--font-size-4);
	}

	.cards-container {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.ps-container {
		display: flex;
		flex-direction: column;
		margin-top: var(--space-6);
	}

	.ps-container__title {
		margin-bottom: 0;
		font-size: var(--font-size-3);
	}

	.ps-container__facts {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.ps-container__facts li {
		margin: 0;
		list-style-position: unset;
	}
</style>
