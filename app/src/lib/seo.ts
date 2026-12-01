import { site } from '$lib/content/site';

/** schema.org Person for the site owner, shared by every page's JSON-LD. */
export function personSchema() {
	return {
		'@type': 'Person',
		name: site.brand.name,
		jobTitle: site.brand.role,
		url: site.siteUrl,
		sameAs: [...site.socials.map((social) => social.href), ...site.researchProfiles]
	};
}

/**
 * Serialises structured data into a `<script type="application/ld+json">` tag
 * for `{@html}` inside `<svelte:head>`. Escapes `<` so content can't close the tag.
 */
export function jsonLdScript(data: Record<string, unknown>): string {
	const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
		/</g,
		'\\u003c'
	);
	return `<script type="application/ld+json">${json}</script>`;
}
