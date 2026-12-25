# Architecture

The portfolio is a static single-page site. There is no backend: the build produces plain HTML, CSS and JavaScript that any static host can serve.

## How a page is put together

`src/main.tsx` mounts `src/App.tsx`, which lays out the page in order:

| Component             | Role                                                 |
| --------------------- | ---------------------------------------------------- |
| `ParticlesBackground` | fixed canvas behind the page                         |
| `Navbar`              | fixed navigation, with a menu button below 768px     |
| `Hero`                | headline, main actions and key numbers               |
| `About` to `Contact`  | one component per section, each wrapped in `Section` |
| `Footer`              | copyright and a link back to the top                 |

`Section` gives every section the same spacing, heading and fade-in, and sets the `id` that navigation links point to.

## Decisions

**Prerendered HTML.** `npm run build` also renders the app to HTML (`src/entry-server.tsx`) and writes it into `dist/index.html` (`scripts/prerender.mjs`). Search engines and link previews get the full content without running JavaScript, and React then takes over the existing HTML in the browser. Components must therefore render without `window` or `document`; use those only inside effects and event handlers.

**Content in a typed file.** Section text lives in `src/data/portfolio.ts`, so updating a job or project does not touch layout code, and TypeScript catches missing fields. The hero is the exception: its headline is part of its design.

**A hand-written particle background.** `react-tsparticles` is deprecated and made `npm ci` fail. A small canvas component does the same job with no dependency.

**Relative asset URLs.** `base: "./"` in `vite.config.ts` lets one build work at a domain root and under `/Portfolio/` on GitHub Pages. Refer to files from `public/` as `./file.png`, not `/file.png` or `import.meta.env.BASE_URL`: the prerender step turns both into root addresses, which break under `/Portfolio/`. The tests serve the site under `/Portfolio/` to catch this.

**Self-hosted font.** Inter is bundled with the site, so visitors make no request to a font service.

**Reduced motion.** With the system setting on, particles stay still, sections do not slide and scrolling is instant.

## Testing

The Playwright tests in `e2e/` run against the production build, in desktop and phone layouts. They cover navigation, the phone menu, the CV download, images, the prerendered HTML, the page with JavaScript off, a 320px layout and WCAG 2.2 AA rules. Any browser console error fails a test.
