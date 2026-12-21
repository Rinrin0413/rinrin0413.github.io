import type { PageLoad } from './$types';
import type {
	ArticleMetadata,
	ItemWithCount,
	ArticleThumbnailImgFmts
} from '#lib/btpc/scripts/types.ts';
import { getTags } from '#lib/btpc/scripts/utils.ts';

export const load: PageLoad = async ({
	url,
	fetch
}): Promise<{
	articles: ArticleMetadata[];
	tags: string[];
	allTags: ItemWithCount[];
	thumbnailImgFmts: ArticleThumbnailImgFmts;
}> => {
	const articles = await (await fetch('/api/articles?indexed=true&' + url.searchParams)).json();
	const tags = getTags(url);
	const allTags = await (await fetch('/api/articles/tags')).json();
	const thumbnailImgFmts = await (await fetch('/api/articles/thumbnail-imgs')).json();
	return { articles, tags, allTags, thumbnailImgFmts };
};
