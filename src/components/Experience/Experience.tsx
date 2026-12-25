import { education, jobs, links } from "../../data/portfolio";
import Section from "../Section/Section";
import TagList from "../Section/TagList";
import TextLink from "../Section/TextLink";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <p className="-mt-4 mb-12 text-lg text-gray-400">
        The highlights of each role.{" "}
        <TextLink href={links.cv} about="full work history">
          See the full CV
        </TextLink>
      </p>

      <ol>
        {jobs.map(({ role, company, period, type, tech, highlights }) => {
          const current = period.endsWith("Present");
          return (
            <li key={role + period} className="group grid lg:grid-cols-[14rem_1fr]">
              <div className="hidden pt-0.5 lg:block">
                <p className="font-medium text-gray-200">{period}</p>
                <p className="mt-1 text-gray-400">{type}</p>
              </div>

              {/* The line runs through every role; the current one has a filled dot. */}
              <div className="relative border-l-2 border-cyan-400/30 pb-14 pl-7 group-last:pb-0 sm:pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-2 border-cyan-400 ${
                    current ? "bg-cyan-400" : "bg-[#030712]"
                  }`}
                />
                <p className="mb-2 text-gray-300 lg:hidden">
                  {period} · {type}
                </p>
                <h3 className="text-xl font-semibold tracking-tight">{role}</h3>
                <p className="mt-1 text-lg text-cyan-400">{company}</p>
                <ul className="mt-4 mb-5 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-gray-400 marker:text-cyan-400/60">
                  {highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <TagList items={tech} />
              </div>
            </li>
          );
        })}
      </ol>

      <h3 className="mt-20 text-2xl font-bold tracking-tight">Education and training</h3>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {education.map(({ title, school, period }) => (
          <li key={title} className="flex flex-col rounded-2xl border border-white/10 bg-gray-900/70 p-6">
            <p className="text-gray-400">{period}</p>
            <p className="mt-3 text-lg leading-snug font-semibold">{title}</p>
            <p className="mt-2 text-cyan-400">{school}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
