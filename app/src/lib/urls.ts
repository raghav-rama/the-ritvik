// Route paths and the production origin. Leaf module: imports nothing, so
// $lib/content/site can build its nav from these without an import cycle.

export const siteUrl = 'https://www.theritvik.in';

/** Blog index. Posts used to live under /post; /post/[slug] now 308-redirects here. */
export const blogPath = '/blog';

export const contactPath = '/contact';

export function postPath(slug: string): string {
	return `${blogPath}/${slug}`;
}

/** Absolute URL on the production domain, for canonicals, OG tags, JSON-LD and the sitemap. */
export function absoluteUrl(path: string): string {
	return path === '/' ? siteUrl : `${siteUrl}${path}`;
}
