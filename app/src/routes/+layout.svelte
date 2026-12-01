<script lang="ts">
	import { PreviewMode, VisualEditing, LiveLoader } from '@sanity/sveltekit';
	import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';
	import type { LayoutProps } from './$types';
	import { client } from '$lib/sanity/client';
	import SiteHeader from '@/components/SiteHeader.svelte';
	import SiteFooter from '@/components/SiteFooter.svelte';
	import NavProgress from '@/components/NavProgress.svelte';

	injectSpeedInsights();

	const { children, data }: LayoutProps = $props();
	const { browserToken, previewEnabled, previewPerspective } = $derived(data);
</script>

<PreviewMode enabled={previewEnabled}>
	<VisualEditing enabled={previewEnabled}>
		<LiveLoader {client} {previewEnabled} {previewPerspective} {browserToken}>
			<a class="skip-link" href="#main">Skip to content</a>
			<NavProgress />
			<SiteHeader />
			<main id="main" class="site-container">
				{@render children()}
			</main>
			<SiteFooter />
		</LiveLoader>
	</VisualEditing>
</PreviewMode>

<style>
	.skip-link {
		position: absolute;
		left: var(--space-3);
		top: -100px;
		z-index: 60;
		padding: var(--space-2) var(--space-3);
		background: var(--black);
		color: var(--white);
		border-radius: var(--radius-sm);
	}

	.skip-link:focus {
		top: var(--space-3);
	}
</style>
