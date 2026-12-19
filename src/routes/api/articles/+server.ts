import type { RequestHandler } from './$types';
import { fetchArticles } from '#lib/btpc/scripts/fetchers.ts';

export const GET: RequestHandler = async ({ url }) => {
	const limit = parseInt(url.searchParams.get('l') ?? '0');
	const tags = url.searchParams.get('t')?.split(',') ?? [];
	const isOnlyIndexed = url.searchParams.get('indexed') === 'true';
	return Response.json(await fetchArticles({ limit, tags, isOnlyIndexed }));
};
