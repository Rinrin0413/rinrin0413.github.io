import type { LayoutLoad } from './$types';
import { waitLocale } from 'svelte-i18n';
import '#lib/scripts/i18n/index.ts';

// The initial locale is set in `#lib/scripts/i18n/index.ts`.
// Do not set it here: this function reruns on a refresh, which would discard the user's choice.
export const load: LayoutLoad = async () => {
	await waitLocale();
};
