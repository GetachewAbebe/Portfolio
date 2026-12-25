# Getachew Abebe: Portfolio

My portfolio as an AI Engineer: selected projects, measured results, experience and contact details, in a fast, accessible single-page site.

**Live:** <https://getachewabebe.github.io/Portfolio/>

![The portfolio's opening screen: name, headline, portrait and key results](docs/images/desktop.png)

## Highlights

- **Case studies** that show the problem, approach, measured result and a diagram of how each system works
- **Responsive** from 320px phones to wide desktops, with a dedicated phone menu
- **Accessible:** automated WCAG 2.2 AA checks, keyboard support and reduced-motion support
- **Content kept apart from code:** projects, jobs and skills live in one typed file
- **Prerendered:** the full content is in the HTML, so search engines can read it without JavaScript
- **Tested:** end-to-end tests run on desktop and phone layouts for every push and pull request
- **Light:** the animated background is a small canvas component, with no particle library

## Tech stack

| Area      | Tools                                  |
| --------- | -------------------------------------- |
| UI        | React 19, TypeScript, Tailwind CSS 4   |
| Animation | Framer Motion, Canvas API              |
| Build     | Vite 8                                 |
| Quality   | Playwright, axe-core, Oxlint, Prettier |
| Delivery  | GitHub Actions, GitHub Pages           |

## Getting started

Requires Node.js 22 or later.

```bash
git clone https://github.com/GetachewAbebe/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command           | Does                                                       |
| ----------------- | ---------------------------------------------------------- |
| `npm run dev`     | start the development server                               |
| `npm run build`   | type check, build and prerender into `dist/`               |
| `npm run preview` | serve the production build                                 |
| `npm test`        | end-to-end and accessibility tests, against the last build |
| `npm run lint`    | lint with Oxlint                                           |
| `npm run format`  | format with Prettier                                       |
| `npm run check`   | everything CI runs                                         |

The first test run needs a browser: `npx playwright install chromium`.

## Project structure

```text
src/
  components/   one folder per section, plus shared Section and TagList
  data/         portfolio.ts, the site's content
assets/         original photo
public/         photo, CV and other static files
e2e/            Playwright tests
scripts/        build-time prerendering
docs/           project documentation
.github/        CI, deployment and dependency updates
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md): how the site is put together, and why
- [Updating content](docs/CONTENT.md): change projects, jobs, skills, the photo or the CV
- [Deployment](docs/DEPLOYMENT.md): publish to GitHub Pages

## Contact

[Email](mailto:gechachin@gmail.com) · [LinkedIn](https://www.linkedin.com/in/getachewabebea/) · [GitHub](https://github.com/GetachewAbebe) · [Medium](https://medium.com/@getachewabebe)
