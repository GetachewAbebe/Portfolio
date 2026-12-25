import { featuredProject, projects } from "../../data/portfolio";
import Section from "../Section/Section";
import TagList from "../Section/TagList";

const linkClass = "text-cyan-400 underline underline-offset-4 hover:text-cyan-300 transition";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <article className="grid lg:grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-gray-900/70">
        <img
          src={featuredProject.image}
          alt={featuredProject.imageAlt}
          width={1280}
          height={720}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="p-6 sm:p-10">
          <h3 className="text-2xl font-bold">{featuredProject.title}</h3>
          <p className="mt-4 mb-6 leading-relaxed text-gray-400">{featuredProject.text}</p>
          <TagList items={featuredProject.tech} />
          <div className="mt-6 flex flex-wrap gap-6">
            <a href={featuredProject.film} target="_blank" rel="noreferrer" className={linkClass}>
              Watch the 89-second film
            </a>
            <a href={featuredProject.code} target="_blank" rel="noreferrer" className={linkClass}>
              View code
            </a>
          </div>
        </div>
      </article>

      <div className="mt-6 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(({ title, text, result, tech, code }) => (
          <article
            key={title}
            className="flex flex-col rounded-2xl border border-white/10 bg-gray-900/70 p-6"
          >
            <h3 className="text-xl font-semibold">{title}</h3>
            {result && <p className="mt-2 font-medium text-cyan-400">{result}</p>}
            <p className="mt-3 mb-6 leading-relaxed text-gray-400">{text}</p>
            <div className="mt-auto">
              <TagList items={tech} />
              {code && (
                <a
                  href={code}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View code for ${title}`}
                  className={`mt-5 inline-block ${linkClass}`}
                >
                  View code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
