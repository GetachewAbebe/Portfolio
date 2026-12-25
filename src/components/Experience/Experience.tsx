import { cvFile, education, jobs } from "../../data/portfolio";
import Section from "../Section/Section";
import TagList from "../Section/TagList";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-14">
        {jobs.map(({ role, company, period, type, tech, highlights }) => (
          <li key={role + period}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <h3 className="text-xl font-semibold tracking-tight">{role}</h3>
              <p className="shrink-0 text-gray-400">{period}</p>
            </div>
            <p className="mt-1 text-gray-300">
              <span className="text-cyan-400">{company}</span>, {type.toLowerCase()}
            </p>
            <ul className="mt-4 mb-5 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-gray-400 marker:text-gray-600">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <TagList items={tech} />
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-xl font-semibold tracking-tight">Education and training</h3>
      <ul className="mt-6 space-y-5">
        {education.map(({ title, school, period }) => (
          <li
            key={title}
            className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
          >
            <p>
              <span className="font-medium">{title}</span>
              <span className="block text-gray-400">{school}</span>
            </p>
            <p className="shrink-0 text-gray-400">{period}</p>
          </li>
        ))}
      </ul>

      <a
        href={cvFile}
        download
        className="mt-12 inline-block font-medium text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition hover:decoration-cyan-400"
      >
        Download the full CV (PDF)
      </a>
    </Section>
  );
}
