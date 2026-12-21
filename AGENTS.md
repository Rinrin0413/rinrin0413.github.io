# AGENTS.md Instructions

This project is Rinrin.rs' official website. Rinrin.rs is a Japanese university student.

This website supports only Japanese and English. Localization is managed via `ja.json` and `en.json` files located in the `src/lib/locales/` directory.

## Technical Stack

- Frontend: Svelte 5, SvelteKit 3, SCSS
- Language: TypeScript 6 (strict mode)
- Hosting: Cloudflare Pages
- Repository: https://github.com/Rinrin0413/rinrin0413.github.io

## Commands

- Clean install: `pnpm install --frozen-lockfile`
- Install deps: `pnpm install`
- Start dev server: `pnpm dev`
  - `pnpm run licenses` to update licenses data
  - `pnpm run project-dates` to update project dates data
- Build: `pnpm build`
- Deployment build: `pnpm build:deploy`
- Check & format & lint: `pnpm check && pnpm format && pnpm lint`

## Code Style

- Use TypeScript strict mode.
  - Use `===` and `!==` (Strict Equality).
  - No implicit booleans in conditionals (e.g., `if (0 < count)` or `if (user !== null)`).
- Use SCSS instead of Vanilla CSS.
  - `src/lib/stylesheets/variables/` directory contains utility SCSS files `_color.scss`, `_mixin.scss`, and `_dimension.scss`.
    Shared definitions are automatically available in Svelte `<style lang="scss">` blocks through Vite. Standalone SCSS modules must use `@use '$lib/stylesheets/variables' as *;`. Add new shared modules to `variables/_index.scss` with `@forward`; keep dependencies within `variables/` explicit to avoid cycles.
    - `_color.scss` defines color variables used throughout the project, including text colors, background colors, header colors, button colors, line color, and other project-wide colors.
    - `_mixin.scss` defines mixins and breakpoints for targeting specific screen widths, specifying fonts or their weights, using glassmorphism or button styles, and providing several general-purpose mixins.
    - `_dimension.scss` defines dimension variables used throughout the project, including header heights, realtime viewport heights, and other project-wide dimensions.
    - Only add variables or mixins to these files if they are shared across **multiple** components or files.
- Import from `src/lib/` in scripts with the `#lib` subpath import, including the file extension (e.g., `import { foo } from '#lib/scripts/utils.ts';`).
  - Sass is the exception: use the `$lib` alias in `@use` (e.g., `@use '$lib/stylesheets/title';`), because Sass parses the `#` in `#lib` as a URL fragment.
- Follow the Svelte 5 best practices. 
  - Use [runes](https://svelte.dev/docs/svelte/what-are-runes) instead of [reactive `$:` statements](https://svelte.dev/docs/svelte/legacy-reactive-assignments).
- Write comments and documentation in English.

## Other Instructions

- When specifying fonts or their weights, use dedicated Sass mixins.
- When using the `z-index` property, ensure you update the Z-Index list in `docs/SPECIFICATION.md`.
- When adding new CSS variables (not Sass variables), ensure you update the CSS Variables list in `docs/SPECIFICATION.md`.
- Commit messages should follow the **Conventional Commits** specification.
  (`<type>[(optional-scope)]: <description>` with optional body and footer)

## Other Docs

- `docs/SPECIFICATION.md`:
	- Z-Index list
	- CSS Variable list (not Sass variables)
	- Font list
	- API Endpoint list
- `docs/blog.md`: Instructions for adding blog articles, including file naming rules and thumbnail image requirements.
- `docs/when-added-new-page.md`: Instructions for what to do when adding a new page.
