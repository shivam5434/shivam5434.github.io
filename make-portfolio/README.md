# Make portfolio

This React/Vite portfolio is separate from the existing static site at the repository root. Figma Make previews this app on its own; the original homepage and stylesheet are unchanged.

From this directory, run `pnpm install --frozen-lockfile` and `pnpm dev` to preview locally, or `pnpm exec tsc --noEmit && pnpm build` to check the app.

To include the portfolio in a static deployment of the existing site, run `pnpm build:pages` and copy the contents of `dist/` into `make-portfolio/` in the published site output. Keep the original `index.html` and `style.css` at the published root. The nested build includes entry files for direct visits to all six portfolio routes and does not require server rewrite rules. Connecting the review branch does not modify GitHub Pages settings or deploy the site.
