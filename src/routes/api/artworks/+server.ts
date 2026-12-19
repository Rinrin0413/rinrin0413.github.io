import type { RequestHandler } from './$types';
import { fetchArtworks } from '#lib/btpc/scripts/fetchers.ts';

export const GET: RequestHandler = async ({ url }) => {
	const category = url.searchParams.get('c') ?? undefined;
	const tags = url.searchParams.get('t')?.split(',') ?? [];
	const license = url.searchParams.get('license') ?? undefined;
	return Response.json(await fetchArtworks({ category, tags, license }));
};
