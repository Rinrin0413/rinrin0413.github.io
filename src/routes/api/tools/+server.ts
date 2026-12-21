import type { RequestHandler } from './$types';
import { fetchTools } from '#lib/btpc/scripts/fetchers.ts';

export const GET: RequestHandler = async ({ url }) => {
	const tags = url.searchParams.get('t')?.split(',') ?? [];
	return Response.json(await fetchTools(tags));
};
