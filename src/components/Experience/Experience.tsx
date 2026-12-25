import { education, jobs } from "../../data/portfolio";
import Section from "../Section/Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {jobs.map(({ role, company, period, type, highlights }) => (
          <li key={role + period} className="grid lg:grid-cols-[16rem_1fr] gap-3 lg:gap-8">
            <div className="text-gray-400">
              <p className="font-medium text-gray-200">{period}</p>
              <p>{type}</p>
            </div>
            <div className="border-l-2 border-cyan-400/30 pl-6">
              <h3 className="text-xl font-semibold">{role}</h3>
              <p className="text-cyan-400">{company}</p>
              <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-gray-400 marker:text-cyan-400/60">
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 mb-8 text-2xl font-bold">Education and training</h3>
      <ul className="grid md:grid-cols-3 gap-8">
        {education.map(({ title, school, period }) => (
          <li key={title}>
            <p className="text-lg font-semibold">{title}</p>
            <p className="mt-1 text-cyan-400">{school}</p>
            <p className="mt-1 text-gray-400">{period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
