import { browser } from '$app/env';
import { init, register } from 'svelte-i18n';

const defaultLocale = 'ja';

register('ja', () => import('../../locales/ja.json'));
register('en', () => import('../../locales/en.json'));

init({
	fallbackLocale: defaultLocale,
	initialLocale: browser ? window.navigator.language : defaultLocale
});
