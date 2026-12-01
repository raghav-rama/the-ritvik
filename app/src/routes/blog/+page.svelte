<script lang="ts">
	import Card from '@/components/Card.svelte';
	import Welcome from '@/components/Welcome.svelte';
	import type { PageProps } from './$types';
	import type { Post } from '@/lib/sanity/queries';
	import { absoluteUrl, blogPath } from '$lib/urls';
	import { jsonLdScript, personSchema } from '$lib/seo';
	import { site } from '$lib/content/site';

	const { data }: PageProps = $props();
	const posts: Post[] = $derived(data.options.initial.data ?? []);
	const metadata = $derived(data.metadata);
	const blogUrl = absoluteUrl(blogPath);
</script>

<div class="blog">
	<header class="blog__header">
		<h1 class="blog__title">{metadata.title}</h1>
		<p class="blog__lede">
			Notes on software engineering, AI, blockchain, and the occasional detour into mindful living.
		</p>
	</header>
	<section aria-label="Recent posts">
		{#if posts.length}
			{#each posts as post, index (post.slug.current)}
				<Card {post} loading={index === 0 ? 'eager' : 'lazy'} />
			{/each}
		{:else}
			<Welcome />
		{/if}
	</section>
</div>

<svelte:head>
	<title>{metadata.title}</title>
	<meta name="description" content={metadata.description} />
	<link rel="canonical" href={blogUrl} />
	<meta name="robots" content="index, follow" />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content={metadata.title} />
	<meta property="og:description" content={metadata.description} />
	<meta property="og:image" content={metadata.image} />
	<meta property="og:site_name" content="The Ritvik Blog" />
	<meta property="og:url" content={blogUrl} />
	<meta property="og:locale" content="en_US" />
	<meta property="article:author" content={site.brand.name} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={metadata.title} />
	<meta name="twitter:description" content={metadata.description} />
	<meta name="twitter:image" content={metadata.image} />
	<meta name="twitter:creator" content={site.twitterHandle} />
	<meta name="twitter:site" content={site.twitterHandle} />

	<meta
		name="keywords"
		content="Software Engineer, Ritvik Singh, AI Agents, Blockchain, Web3, Spirituality, Technology Blog, Web Development"
	/>
	<meta name="author" content={site.brand.name} />
	<meta name="theme-color" content="#FF0000" />

	<meta name="language" content="English" />
	<meta name="geo.region" content="IN" />

	{@html jsonLdScript({
		'@type': 'Blog',
		name: 'The Ritvik Blog',
		url: blogUrl,
		author: personSchema()
	})}
</svelte:head>

<style>
	.blog {
		padding: var(--space-5) 0 var(--space-4);
	}

	.blog__header {
		padding-bottom: var(--space-4);
		border-bottom: 1px solid var(--gray-200);
	}

	.blog__title {
		font-size: clamp(2rem, 5vw, 3rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
		font-weight: 800;
		margin: 0 0 var(--space-3);
	}

	.blog__lede {
		font-family: var(--font-family-serif), serif;
		font-size: var(--font-size-3);
		line-height: 1.6;
		color: var(--gray-600);
		margin: 0;
		max-width: 60ch;
	}
</style>
