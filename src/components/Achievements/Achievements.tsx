import { achievements } from "../../data/portfolio";

/** Measured results, directly under the introduction. */
export default function Achievements() {
  return (
    <section id="achievements" aria-label="Key results" className="border-t border-white/10 px-6 py-10">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {achievements.map(({ value, text, source }) => (
          <li key={source}>
            <p className="text-3xl font-bold tracking-tight text-cyan-400 sm:text-4xl">{value}</p>
            <p className="mt-2 text-gray-200">{text}</p>
            <p className="mt-1 text-sm text-gray-400">{source}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
