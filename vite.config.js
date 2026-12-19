import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import preprocess from 'svelte-preprocess';
import { mdsvex } from 'mdsvex';
import mdsvexConf from './mdsvex.config.js';
import license from 'rollup-plugin-license';
import { fileURLToPath } from 'node:url';

const ALLOWED_LICENSES = ['0BSD', 'BSD-2-Clause', 'BSD-3-Clause', 'MIT'];

const CLOUDFLARE_ROUTES_EXCLUDE = [
	// ▼ Build Artifacts ▼
	'<build>',

	// ▼ Static Assets ▼
	// "<files>",
	'/.well-known/*',
	'/favicon.ico',
	'/images/*',
	'/manifest.json',
	'/robots.txt',
	'/scripts/*',

	// ▼ Pre-rendered Pages ▼
	'<prerendered>'
];

function onWarn(warning, handler) {
	const IGNORED_WARNS = ['a11y_no_noninteractive_tabindex'];
	if (IGNORED_WARNS.includes(warning.code)) return;
	handler(warning);
}

export default defineConfig({
	plugins: [
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations#vitePreprocess
			// for more information about preprocessors
			preprocess: [mdsvex(mdsvexConf), vitePreprocess(), preprocess({ preserve: ['scss'] })],

			adapter: adapter({ routes: { exclude: CLOUDFLARE_ROUTES_EXCLUDE } }),

			extensions: ['.svelte', ...mdsvexConf.extensions],

			onwarn: onWarn
		}),
		license({
			thirdParty: {
				allow: {
					test: ({ license }) => {
						if (license === undefined || license === null) return false;
						return ALLOWED_LICENSES.some(
							(allowed) => license === allowed || license === `(${allowed})`
						);
					},
					failOnUnlicensed: true,
					failOnViolation: true
				}
			}
		})
	],
	resolve: {
		alias: {
			// Only for Sass. Scripts must use the `#lib` subpath import instead.
			// Sass cannot load `#lib/...` because it parses the `#` as a URL fragment.
			$lib: fileURLToPath(new URL('./src/lib', import.meta.url))
		}
	},
	css: {
		preprocessorOptions: {
			scss: {
				// Sass modules loaded through @use keep their own explicit dependencies.
				additionalData: (source, filename) =>
					typeof filename === 'string' && filename.includes('.svelte')
						? `@use '$lib/stylesheets/variables' as *;\n${source}`
						: source
			}
		}
	},
	server: { fs: { allow: ['articles', 'artworks', 'projects'] } },
	environments: {
		ssr: {
			// The Cloudflare adapter pre-bundles SSR dependencies during development.
			optimizeDeps: {
				// Find the dependencies before the first request.
				// Otherwise, each newly found dependency reloads the server and the request fails.
				entries: ['src/**/*.{svelte,ts}'],
				// A pre-bundled copy would have its own `HttpError` class,
				// which turns `error(404)` into a 500 response.
				exclude: ['@sveltejs/kit']
			}
		}
	}
});
