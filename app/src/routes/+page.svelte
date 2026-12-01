<script lang="ts">
	import ButtonLink from '@/components/ButtonLink.svelte';
	import { site, type SectionCopy } from '$lib/content/site';
	import { absoluteUrl } from '$lib/urls';
	import { jsonLdScript, personSchema } from '$lib/seo';

	const url = absoluteUrl('/');
	const { homeTitle: title, homeDescription: description } = site.seo;
	const personId = `${site.siteUrl}/#person`;

	/** 0-based list index → "01", "02", … for the service cards. */
	const serviceNumber = (index: number) => String(index + 1).padStart(2, '0');
</script>

{#snippet sectionHead(titleId: string, copy: SectionCopy)}
	<header class="section__head">
		<p class="eyebrow">{copy.eyebrow}</p>
		<h2 id={titleId} class="section__title">{copy.title}</h2>
		{#if copy.lede}
			<p class="section__lede">{copy.lede}</p>
		{/if}
	</header>
{/snippet}

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta name="robots" content="index, follow" />

	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={site.ogImage} />
	<meta property="og:site_name" content={site.brand.name} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={site.ogImage} />
	<meta name="twitter:creator" content={site.twitterHandle} />
	<meta name="twitter:site" content={site.twitterHandle} />

	<meta name="author" content={site.brand.name} />
	<meta name="theme-color" content="#FF0000" />
	<meta name="geo.region" content="IN" />

	{@html jsonLdScript({
		'@graph': [
			{ ...personSchema(), '@id': personId },
			{
				'@type': 'ProfessionalService',
				name: site.brand.name,
				url,
				description,
				areaServed: 'Worldwide',
				founder: { '@id': personId },
				knowsAbout: site.services.map((service) => service.title)
			}
		]
	})}
</svelte:head>

<section class="hero" aria-labelledby="hero-title">
	<div class="hero__copy">
		<p class="eyebrow">{site.hero.eyebrow}</p>
		<h1 id="hero-title" class="hero__title">{site.hero.title}</h1>
		<p class="hero__lede">{site.hero.lede}</p>
		<div class="actions">
			<ButtonLink href={site.contact.bookingUrl}>Book a 30-min call</ButtonLink>
			<ButtonLink href="#services" variant="secondary">See services</ButtonLink>
		</div>
	</div>
</section>

<section id="services" class="section" aria-labelledby="services-title">
	{@render sectionHead('services-title', site.sections.services)}

	<ul class="services">
		{#each site.services as service, index (service.id)}
			<li class="service">
				<span class="service__index" aria-hidden="true">{serviceNumber(index)}</span>
				<h3 class="service__title">{service.title}</h3>
				<p class="service__summary">{service.summary}</p>
				<ul class="service__points">
					{#each service.points as point (point)}
						<li>{point}</li>
					{/each}
				</ul>
			</li>
		{/each}
		<li class="service service--cta">
			<h3 class="service__title">{site.servicesFallback.title}</h3>
			<p class="service__summary">{site.servicesFallback.body}</p>
			<ButtonLink href={site.contact.bookingUrl} size="sm">Book a call</ButtonLink>
		</li>
	</ul>
</section>

<section id="work" class="section" aria-labelledby="work-title">
	{@render sectionHead('work-title', site.sections.work)}

	<ul class="work">
		{#each site.work as item (item.company)}
			<li>
				<a class="work-card" href={item.url} target="_blank" rel="noopener noreferrer">
					<span class="work-card__brand">
						<img
							class="work-card__logo"
							class:work-card__logo--icon={!item.logo.includesName}
							src={item.logo.src}
							width={item.logo.width}
							height={item.logo.height}
							alt={item.logo.includesName ? item.company : ''}
							loading="lazy"
						/>
						{#if !item.logo.includesName}
							<span class="work-card__name">{item.company}</span>
						{/if}
						<span class="work-card__arrow" aria-hidden="true">↗</span>
					</span>
					<span class="work-card__line">{item.line}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section id="how" class="section" aria-labelledby="how-title">
	{@render sectionHead('how-title', site.sections.how)}

	<ul class="models">
		{#each site.engagementModels as model (model.title)}
			<li class="model">
				<h3 class="model__title">{model.title}</h3>
				<p class="model__summary">{model.summary}</p>
				<p class="model__best"><span>Best for</span> {model.bestFor}</p>
			</li>
		{/each}
	</ul>

	<ul class="principles">
		{#each site.principles as principle (principle.title)}
			<li class="principle">
				<h3 class="principle__title">{principle.title}</h3>
				<p class="principle__body">{principle.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section id="stack" class="section" aria-labelledby="stack-title">
	{@render sectionHead('stack-title', site.sections.stack)}
	<ul class="chips chips--large">
		{#each site.techStack as tool (tool)}
			<li class="chip">{tool}</li>
		{/each}
	</ul>
</section>

<section class="cta" aria-labelledby="cta-title">
	<p class="eyebrow">{site.sections.cta.eyebrow}</p>
	<h2 id="cta-title" class="cta__title">{site.sections.cta.title}</h2>
	<p class="cta__lede">{site.sections.cta.lede}</p>
	<div class="actions">
		<ButtonLink href={site.contact.bookingUrl}>Book a call</ButtonLink>
		<ButtonLink href="mailto:{site.contact.email}" variant="secondary">
			Email {site.contact.email}
		</ButtonLink>
	</div>
</section>

<style>
	.eyebrow {
		margin: 0 0 var(--space-3);
		font-family: var(--font-family-mono), monospace;
		font-size: var(--font-size-0);
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-ink);
	}

	/* Hero */
	.hero {
		position: relative;
		padding: var(--space-6) 0 var(--space-5);
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: -40px 0 auto auto;
		width: min(520px, 80vw);
		height: 320px;
		background: radial-gradient(closest-side, var(--orange-100), transparent);
		filter: blur(20px);
		opacity: 0.8;
		z-index: -1;
		pointer-events: none;
	}

	.hero__title {
		margin: 0 0 var(--space-4);
		font-size: clamp(2.25rem, 6vw, 4rem);
		line-height: 1.05;
		letter-spacing: -0.035em;
		font-weight: 800;
		max-width: 18ch;
		/* Even line lengths; also stops "full-stack" splitting at its hyphen. */
		text-wrap: balance;
	}

	.hero__lede {
		margin: 0 0 var(--space-5);
		max-width: 58ch;
		font-size: var(--font-size-3);
		line-height: 1.6;
		color: var(--gray-700);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}

	/* Sections */
	.section {
		padding: var(--space-6) 0 0;
	}

	.section__head {
		margin-bottom: var(--space-5);
	}

	.section__title {
		margin: 0;
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		line-height: 1.15;
		letter-spacing: -0.03em;
		font-weight: 800;
	}

	.section__lede {
		margin: var(--space-3) 0 0;
		max-width: 60ch;
		color: var(--gray-600);
		font-size: var(--font-size-3);
		line-height: 1.5;
	}

	/* Services */
	.services {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-4);
	}

	.service {
		padding: var(--space-5) var(--space-4);
		border: 1px solid var(--gray-200);
		border-radius: var(--radius-lg);
		background: var(--white);
		transition: border-color 150ms ease;
	}

	.service:hover {
		border-color: var(--black);
	}

	.service--cta {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		background: var(--surface-warm);
		border: 2px dashed var(--orange-300);
	}

	.service--cta:hover {
		border-color: var(--accent-ink);
	}

	.service__index {
		font-family: var(--font-family-mono), monospace;
		font-weight: 700;
		color: var(--accent-ink);
	}

	.service__title {
		margin: var(--space-2) 0 var(--space-3);
		font-size: var(--font-size-4);
		line-height: 1.25;
		letter-spacing: -0.01em;
	}

	.service__summary {
		margin: 0 0 var(--space-3);
		line-height: 1.55;
		color: var(--gray-700);
	}

	.service__points {
		margin: 0;
		padding-left: 1.1em;
		font-size: var(--font-size-1);
		line-height: 1.7;
		color: var(--gray-600);
	}

	/* Work */
	.work {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-4);
	}

	.work-card {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		height: 100%;
		padding: var(--space-5) var(--space-4);
		border: 1px solid var(--gray-200);
		border-radius: var(--radius-lg);
		color: var(--black);
		text-decoration: none;
		transition: border-color 150ms ease;
	}

	.work-card:hover {
		border-color: var(--black);
	}

	.work-card:focus-visible {
		outline: 3px solid var(--blue-600);
		outline-offset: 3px;
	}

	.work-card__brand {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 48px;
	}

	.work-card__logo {
		height: 30px;
		width: auto;
	}

	.work-card__logo--icon {
		height: 44px;
	}

	.work-card__name {
		font-size: var(--font-size-5);
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.work-card__arrow {
		margin-left: auto;
		font-size: var(--font-size-4);
		color: var(--gray-600);
	}

	.work-card:hover .work-card__arrow {
		color: var(--accent-ink);
	}

	.work-card__line {
		font-size: var(--font-size-3);
		line-height: 1.5;
		color: var(--gray-700);
	}

	/* Chips */
	.chips {
		list-style: none;
		margin: auto 0 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.chip {
		padding: 4px 10px;
		border-radius: 999px;
		background: var(--gray-100);
		border: 1px solid var(--gray-200);
		font-family: var(--font-family-mono), monospace;
		font-size: var(--font-size-0);
		font-weight: 500;
	}

	.chips--large .chip {
		padding: 8px 14px;
		font-size: var(--font-size-1);
		background: var(--white);
	}

	/* Engagement */
	.models {
		list-style: none;
		margin: 0 0 var(--space-5);
		padding: 0;
		display: grid;
		gap: var(--space-4);
	}

	.model {
		padding: var(--space-4);
		border-radius: var(--radius-lg);
		background: var(--surface-warm);
		border: 1px solid var(--orange-200);
	}

	.model__title {
		margin: 0 0 var(--space-2);
		font-size: var(--font-size-4);
	}

	.model__summary {
		margin: 0 0 var(--space-3);
		line-height: 1.55;
	}

	.model__best {
		margin: 0;
		font-size: var(--font-size-1);
		color: var(--gray-700);
	}

	.model__best span {
		display: block;
		font-family: var(--font-family-mono), monospace;
		font-size: var(--font-size-0);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--accent-ink);
	}

	.principles {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-4) var(--space-5);
	}

	.principle {
		padding-top: var(--space-3);
		border-top: 2px solid var(--black);
	}

	.principle__title {
		margin: 0 0 var(--space-2);
		font-size: var(--font-size-3);
	}

	.principle__body {
		margin: 0;
		line-height: 1.55;
		color: var(--gray-700);
	}

	/* Final CTA */
	.cta {
		margin-top: var(--space-7);
		padding: var(--space-6) var(--space-4);
		border: 2px solid var(--black);
		border-radius: var(--radius-lg);
		background: var(--surface-warm);
	}

	.cta__title {
		margin: 0 0 var(--space-3);
		font-size: clamp(1.75rem, 4.5vw, 2.75rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
		max-width: 20ch;
	}

	.cta__lede {
		margin: 0 0 var(--space-5);
		max-width: 52ch;
		font-size: var(--font-size-3);
		line-height: 1.55;
	}

	@media (min-width: 700px) {
		.services,
		.principles {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.section {
			padding-top: var(--space-7);
		}

		.cta {
			padding: var(--space-7) var(--space-6);
		}
	}

	@media (min-width: 900px) {
		.hero {
			padding-top: var(--space-7);
		}

		.services {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.work,
		.models {
			grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
		}

		.work {
			--columns: 2;
		}
	}
</style>
