# Updating content

| To change                                                | Edit                           |
| -------------------------------------------------------- | ------------------------------ |
| About, skills, projects, jobs, education, results, links | `src/data/portfolio.ts`        |
| Headline, introduction and key numbers                   | `src/components/Hero/Hero.tsx` |
| Photo                                                    | `public/profile.png` (square)  |
| CV                                                       | `public/Getachew_Abebe_CV.pdf` |
| Page title and search description                        | `index.html`                   |

## Add a project

Add an entry to `projects` in `src/data/portfolio.ts`:

```ts
{
  title: "Project name",
  text: "What it does, in one or two sentences.",
  result: "75% better context precision", // optional
  tech: ["Python", "LangGraph"],
  code: "https://github.com/...", // optional
},
```

## Keep the CV in step

The [Curriculum_Vitae](https://github.com/GetachewAbebe/Curriculum_Vitae) repository is the source for job dates, results and the PDF. When it changes, copy its new PDF into `public/` and update `portfolio.ts` to match.

Run `npm run check` before committing.
