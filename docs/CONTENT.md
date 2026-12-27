# Updating content

| To change                                                                       | Edit                                                                                            |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Name, headline, introduction, projects, jobs, education, skills, results, links | `src/data/portfolio.ts`                                                                         |
| Page title, search description and structured data                              | `index.html`                                                                                    |
| CV                                                                              | `public/Getachew_Abebe_CV.pdf`                                                                  |
| Photo                                                                           | `assets/profile.png` is the original; the site uses `public/profile.webp` (square, about 640px) |
| Link preview image                                                              | `scripts/og-image.mjs`, then run `npm run images`                                               |

## Add a case study

Add an entry to `caseStudies` in `src/data/portfolio.ts`:

```ts
{
  title: "Project name",
  summary: "One or two sentences for the card.",
  metric: "75%",
  metricLabel: "better context precision",
  problem: "What was hard, and why it mattered.",
  approach: "What you built, and the key decision behind it.",
  result: "What changed, with the number.",
  steps: [
    { label: "Question", note: "in plain language" },
    { label: "Fallback", note: "only when needed", conditional: true }, // drawn dashed
  ],
  tech: ["Python", "LangGraph"],
  code: "https://github.com/...", // optional
},
```

Four or five steps fit best. Projects without a measured result belong in `moreProjects`, or in `currentProjects` to appear first.

## Keep the CV in step

The [Curriculum_Vitae](https://github.com/GetachewAbebe/Curriculum_Vitae) repository is the source for job dates, results and the PDF. When it changes, copy its new PDF into `public/` and update `portfolio.ts` to match.

Run `npm run check` before committing.
