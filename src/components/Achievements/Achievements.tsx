import { achievements } from "../../data/portfolio";
import Section from "../Section/Section";

export default function Achievements() {
  return (
    <Section id="achievements" title="Key results">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {achievements.map(({ value, text, source }) => (
          <li key={source}>
            <p className="text-5xl font-bold text-cyan-400">{value}</p>
            <p className="mt-3 text-lg">{text}</p>
            <p className="mt-1 text-gray-400">{source}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
