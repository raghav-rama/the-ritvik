import { redirect } from '@sveltejs/kit';
import { postPath } from '$lib/urls';
import type { RequestHandler } from './$types';

// Posts moved from /post/[slug] to /blog/[slug]. Permanent redirect keeps
// search rankings and shared links working.
export const GET: RequestHandler = ({ params, url }) => {
	redirect(308, `${postPath(params.slug)}${url.search}`);
};
