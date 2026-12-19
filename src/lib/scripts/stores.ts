import { writable } from 'svelte/store';
import { browser } from '$app/env';
import { toggleScrollPrevention } from '#lib/scripts/utils.ts';

export const isDrawerMenuOpened = writable(false);
isDrawerMenuOpened.subscribe((value) => {
	if (browser) toggleScrollPrevention(value);
});
