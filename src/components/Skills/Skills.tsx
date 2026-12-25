import { skillGroups } from "../../data/portfolio";
import Section from "../Section/Section";

export default function Skills() {
  return (
    <Section id="skills" title="Stack">
      <dl className="space-y-6">
        {skillGroups.map(({ title, items }) => (
          <div key={title} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-8">
            <dt className="font-semibold">{title}</dt>
            <dd className="leading-relaxed text-gray-400">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
