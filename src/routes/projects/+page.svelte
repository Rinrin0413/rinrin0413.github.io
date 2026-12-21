<script lang="ts">
	import HeadMetadata from '#lib/components/HeadMetadata.svelte';
	import Title from '#lib/components/Title.svelte';
	import ShareButton from '#lib/btpc/components/ShareButton.svelte';
	import StatusAndLangAndLicensePicker from '#lib/components/projects/StatusAndLangAndLicensePicker.svelte';
	import TagPicker from '#lib/btpc/components/tag/picker/TagPicker.svelte';
	import ProjectCard from '#lib/components/projects/ProjectCard.svelte';
	import ClearTagsButton from '#lib/btpc/components/tag/ClearTagsButton.svelte';

	import type { PageData } from './$types';
	import { PAGE_FULL_TITLE_PART } from '#lib/scripts/variables.ts';
	import { fly } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { WIDE_CARD_ANIM_PARAMS } from '#lib/btpc/scripts/variables.ts';
	import { _ } from 'svelte-i18n';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let projects = $derived(data.projects);

	const TITLE = 'Dev. Projects';
</script>

<HeadMetadata title={TITLE} desc="Rinrin.rs の開発プロジェクト" />

<section>
	<Title text={TITLE} atPageTop />
	<div><ShareButton title={PAGE_FULL_TITLE_PART + TITLE} /></div>
	<StatusAndLangAndLicensePicker
		allStatuses={data.allStatuses}
		allLangs={data.allLangs}
		allLicenses={data.allLicenses}
		pickedStatus={data.status}
		pickedLang={data.lang}
		pickedLicense={data.license}
	/>
	<TagPicker allTags={data.allTags} pickedTags={data.tags} doesNotConvertToUpperCase />

	{#if 0 < projects.length}
		<ul>
			{#each projects as meta (meta.id)}
				<li
					in:fly|global={WIDE_CARD_ANIM_PARAMS.transitionIn}
					out:fly|global={WIDE_CARD_ANIM_PARAMS.transitionOut}
					animate:flip={WIDE_CARD_ANIM_PARAMS.animate}
				>
					<ProjectCard {meta} />
				</li>
			{/each}
		</ul>
	{:else}
		<h2>{$_('projects.noMatchingProjectsFound')}</h2>
		<ClearTagsButton />
	{/if}
</section>

<style lang="scss">
	@use '$lib/btpc/stylesheets/index_page';
	@use '$lib/btpc/stylesheets/wide_card_index_page.scss';
</style>
