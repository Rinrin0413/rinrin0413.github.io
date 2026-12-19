import { resolveProjectDate } from '#lib/btpc/scripts/projects/dates.ts';
import type { PageLoad } from './$types';
import type { Component } from 'svelte';
import type { ProjectMetadata } from '#lib/btpc/scripts/types.ts';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({
	params
}): Promise<{
	component: Component;
	frontmatter: ProjectMetadata;
}> => {
	const { default: component, metadata: frontmatter } = await import(
		`../../../../../projects/${params.slug}.md`
	).catch(err);
	return { component, frontmatter: resolveProjectDate(frontmatter) };
};

function err() {
	throw error(404);
}
