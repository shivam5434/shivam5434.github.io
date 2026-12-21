# Shivam Kumar — Portfolio

A React and Vite portfolio with selected work, writing, and reading notes.

- Run `pnpm install --frozen-lockfile` to install dependencies.
- Run `pnpm dev` for local development.
- Run `pnpm exec tsc --noEmit && pnpm build:pages` to check and build the site for GitHub Pages.

GitHub Pages publishes `main` from `/docs`. After changing the source, run `pnpm build:pages`, replace the generated files in `docs/` with the contents of `dist/`, and keep `docs/.nojekyll`. Commit the updated output with the source changes. The build includes entry pages for direct links to each portfolio section.
