# Architecture

The portfolio is a static single-page site. There is no backend: the build produces plain HTML, CSS and JavaScript that any static host can serve.

## How a page is put together

`src/main.tsx` mounts `src/App.tsx`, which lays out the page in order:

| Component                                  | Role                                                                                              |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `Navbar`                                   | fixed navigation that marks the section in view, with a menu button below 768px                   |
| `Hero`                                     | name, headline, main actions and profile links, over `ParticlesBackground`                        |
| `Achievements`                             | four measured results                                                                             |
| `Projects`                                 | current work, a featured project and a grid of cards; three open a case study (`CaseStudyDialog`) |
| `Experience`, `About`, `Skills`, `Contact` | the remaining sections                                                                            |
| `Footer`                                   | copyright and profile links                                                                       |

`Section` gives the titled sections the same layout and fade-in, and sets the `id` that navigation links point to.

## Decisions

**Prerendered HTML.** `npm run build` also renders the app to HTML (`src/entry-server.tsx`) and writes it into `dist/index.html` (`scripts/prerender.mjs`). Search engines and link previews get the full content without running JavaScript, and React then takes over the existing HTML in the browser. Components must therefore render without `window` or `document`; use those only inside effects and event handlers.

**Evidence before description.** Results come straight after the introduction, and project cards lead with the measured result. The detail (problem, approach, result and a diagram) opens in a native `<dialog>`, so the page stays easy to skim.

**Content in a typed file.** Text lives in `src/data/portfolio.ts`, so updating a job or project does not touch layout code, and TypeScript catches missing fields.

**Diagrams as HTML.** `Pipeline` draws each case study's steps as an ordered list, so they reflow on phones and can be read by screen readers.

**A hand-written particle background.** `react-tsparticles` is deprecated and made `npm ci` fail. A small canvas component does the same job with no dependency.

**Relative asset URLs.** `base: "./"` in `vite.config.ts` lets one build work at a domain root and under `/Portfolio/` on GitHub Pages. Refer to files from `public/` as `./file.png`, not `/file.png` or `import.meta.env.BASE_URL`: the prerender step turns both into root addresses, which break under `/Portfolio/`. The tests serve the site under `/Portfolio/` to catch this.

**Self-hosted font.** Inter is bundled with the site, so visitors make no request to a font service.

**Sections visible by default.** The fade-in is a CSS scroll animation (`.reveal` in `src/index.css`), so content still appears if JavaScript fails, when printing, and in browsers without scroll animations.

**Reduced motion.** With the system setting on, particles stay still, sections do not slide and scrolling is instant.

## Testing

The Playwright tests in `e2e/` run against the production build, in desktop and phone layouts. They cover navigation, the phone menu, copying the email address, the CV download, images, the link preview image, the prerendered HTML, the page without JavaScript, printing, a 320px layout and WCAG 2.2 AA rules. Any browser console error fails a test.
