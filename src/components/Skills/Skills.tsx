import { skillGroups } from "../../data/portfolio";
import Section from "../Section/Section";
import TagList from "../Section/TagList";

export default function Skills() {
  return (
    <Section id="skills" title="Stack">
      <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
        {skillGroups.map(({ title, items }) => (
          <div key={title}>
            <h3 className="mb-4 text-xl font-semibold">{title}</h3>
            <TagList items={items} />
          </div>
        ))}
      </div>
    </Section>
  );
}
