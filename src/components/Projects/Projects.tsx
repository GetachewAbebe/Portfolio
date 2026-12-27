import type { ReactNode } from "react";
import { caseStudies, currentProjects, film, moreProjects } from "../../data/portfolio";
import Section from "../Section/Section";
import TagList from "../Section/TagList";
import TextLink from "../Section/TextLink";
import CaseStudyDialog from "./CaseStudyDialog";

const cardClass =
  "rounded-2xl border border-white/10 bg-gray-900/70 transition-colors hover:border-cyan-400/40";

type CardProps = {
  title: string;
  text: string;
  tech: string[];
  result?: ReactNode;
  children?: ReactNode;
};

function ProjectCard({ title, text, tech, result, children }: CardProps) {
  return (
    <article className={`flex flex-col p-6 ${cardClass}`}>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      {result}
      <p className="mt-3 mb-6 leading-relaxed text-gray-400">{text}</p>
      <div className="mt-auto">
        <TagList items={tech} />
        {children && <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">{children}</div>}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="mb-6 grid gap-6 md:grid-cols-2">
        {currentProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      <article className={`grid overflow-hidden lg:grid-cols-2 ${cardClass}`}>
        <img
          src={film.image}
          alt={film.imageAlt}
          width={1280}
          height={720}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="self-center p-6 sm:p-10">
          <h3 className="text-2xl font-bold tracking-tight">{film.title}</h3>
          <p className="mt-4 mb-6 leading-relaxed text-gray-400">{film.text}</p>
          <TagList items={film.tech} />
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <TextLink href={film.video} about={film.title}>
              Watch the 89-second film
            </TextLink>
            <TextLink href={film.code} about={film.title}>
              View code
            </TextLink>
          </div>
        </div>
      </article>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {caseStudies.map((study) => (
          <ProjectCard
            key={study.title}
            title={study.title}
            text={study.summary}
            tech={study.tech}
            result={
              <p className="mt-3 text-gray-300">
                <span className="block text-4xl font-bold tracking-tight text-cyan-400">{study.metric}</span>
                {study.metricLabel}
              </p>
            }
          >
            <CaseStudyDialog study={study} />
            {study.code && (
              <TextLink href={study.code} about={study.title}>
                View code
              </TextLink>
            )}
          </ProjectCard>
        ))}
        {moreProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}
