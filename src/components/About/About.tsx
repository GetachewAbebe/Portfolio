import { about, focusAreas } from "../../data/portfolio";
import Section from "../Section/Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="space-y-6 text-lg leading-relaxed text-gray-300">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="space-y-6">
          {focusAreas.map(({ title, text }) => (
            <div key={title} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
              <dt className="text-xl font-semibold text-cyan-400">{title}</dt>
              <dd className="mt-2 text-gray-400">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
