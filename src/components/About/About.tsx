import { about, focusAreas } from "../../data/portfolio";
import Section from "../Section/Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-gray-300">
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <dl className="mt-12 grid gap-8 md:grid-cols-3">
        {focusAreas.map(({ title, text }) => (
          <div key={title}>
            <dt className="font-semibold">{title}</dt>
            <dd className="mt-2 leading-relaxed text-gray-400">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
