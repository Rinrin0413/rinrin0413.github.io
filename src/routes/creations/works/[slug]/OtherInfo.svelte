<script lang="ts">
	import CcLicense from '#lib/btpc/components/CcLicense.svelte';

	import type { ArtworkMetadata } from '#lib/btpc/scripts/types.ts';
	import { _ } from 'svelte-i18n';
	import { CC_LICENSES } from '#lib/btpc/components/CcLicense.svelte';

	interface Props {
		metadata: ArtworkMetadata;
	}

	let { metadata }: Props = $props();
</script>

<div class="other-info">
	<table>
		<tbody>
			<tr>
				<td>{$_('w.category')}</td>
				<td><span><a href="/creations?c={metadata.category}">{metadata.category}</a></span></td>
			</tr>
			<tr>
				<td>{$_('w.tags')}</td>
				<td>
					{#each metadata.tags as tag (tag)}<a href="/creations?t={tag}" class="link">
							{tag}
						</a>{/each}
				</td>
			</tr>
			<tr>
				<td>{$_('w.usedTools')}</td>
				<td>
					<span>
						{#each metadata.usedTools as tool, i (tool)}{#if 0 < i},
							{/if}{tool}{/each}
					</span>
				</td>
			</tr>
			{#if metadata.license !== null}
				<tr>
					<td>{$_('w.license')}</td>
					<td>
						<span>
							{#if CC_LICENSES.includes(metadata.license)}
								<CcLicense license={metadata.license} />
							{:else}
								{metadata.license}
							{/if}
						</span>
					</td>
				</tr>
			{/if}
		</tbody>
	</table>
</div>

<style lang="scss">
	@use '$lib/btpc/stylesheets/other_info.scss';
</style>
