import { fetchArticleThumbnailImgFmt } from '#lib/btpc/scripts/fetchers.ts';

export const prerender = true;

export const GET = async () => Response.json(await fetchArticleThumbnailImgFmt());
