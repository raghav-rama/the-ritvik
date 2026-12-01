import { site } from '$lib/content/site';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => {
	return {
		metadata: {
			title: `Contact | ${site.brand.name}`,
			description: `Book a call or reach ${site.brand.name} by email, Telegram, LinkedIn, X or GitHub.`,
			image: site.ogImage
		}
	};
};
