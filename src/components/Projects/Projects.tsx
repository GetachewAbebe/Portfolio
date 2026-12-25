import { caseStudies, film, moreProjects, type CaseStudy } from "../../data/portfolio";
import Section from "../Section/Section";
import TagList from "../Section/TagList";
import TextLink from "../Section/TextLink";
import Pipeline from "./Pipeline";

function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const details = [
    { term: "Problem", text: study.problem },
    { term: "Approach", text: study.approach },
    { term: "Result", text: study.result },
  ];

  return (
    <article>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <h3 className="text-2xl font-semibold tracking-tight">{study.title}</h3>
        <p className="shrink-0 text-gray-300">
          <span className="text-2xl font-bold text-cyan-400">{study.metric}</span> {study.metricLabel}
        </p>
      </div>

      <div className="mt-6">
        <Pipeline steps={study.steps} />
      </div>

      <dl className="mt-6 grid gap-6 md:grid-cols-3">
        {details.map(({ term, text }) => (
          <div key={term}>
            <dt className="font-semibold">{term}</dt>
            <dd className="mt-1 leading-relaxed text-gray-400">{text}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <TagList items={study.tech} />
        {study.code && (
          <TextLink href={study.code} about={study.title}>
            View code
          </TextLink>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-20">
        {caseStudies.map((study) => (
          <CaseStudyArticle key={study.title} study={study} />
        ))}

        <article className="grid items-center gap-8 md:grid-cols-2">
          <img
            src={film.image}
            alt={film.imageAlt}
            width={1280}
            height={720}
            loading="lazy"
            className="aspect-video w-full rounded-lg object-cover"
          />
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{film.title}</h3>
            <p className="mt-3 mb-5 leading-relaxed text-gray-400">{film.text}</p>
            <TagList items={film.tech} />
            <div className="mt-5 flex flex-wrap gap-6">
              <TextLink href={film.video} about={film.title}>
                Watch the 89-second film
              </TextLink>
              <TextLink href={film.code} about={film.title}>
                View code
              </TextLink>
            </div>
          </div>
        </article>

        <div>
          <h3 className="text-xl font-semibold tracking-tight">More work</h3>
          <ul className="mt-6 grid gap-8 md:grid-cols-3">
            {moreProjects.map(({ title, text, tech }) => (
              <li key={title} className="flex flex-col">
                <h4 className="font-semibold">{title}</h4>
                <p className="mt-2 mb-4 leading-relaxed text-gray-400">{text}</p>
                <div className="mt-auto">
                  <TagList items={tech} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
