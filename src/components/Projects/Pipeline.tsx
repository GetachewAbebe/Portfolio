import type { Step } from "../../data/portfolio";

/** How a system works, as a row of steps (stacked on phones). Conditional steps are dashed. */
export default function Pipeline({ steps }: { steps: Step[] }) {
  return (
    <ol aria-label="How it works" className="flex flex-col gap-6 md:flex-row md:gap-5">
      {steps.map(({ label, note, conditional }, i) => (
        <li
          key={label}
          className={`relative flex flex-1 items-baseline justify-between gap-4 rounded-lg border px-3 py-2 md:block md:py-3 ${
            conditional ? "border-dashed border-cyan-400/70" : "border-white/15 bg-white/[0.03]"
          }`}
        >
          {i > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-6 left-4 text-gray-400 md:top-1/2 md:-left-[1.15rem] md:-translate-y-1/2"
            >
              <span className="md:hidden">↓</span>
              <span className="hidden md:inline">→</span>
            </span>
          )}
          <p className="text-sm leading-snug font-semibold">{label}</p>
          <p className="text-right text-xs leading-snug text-gray-400 md:mt-1 md:text-left">{note}</p>
        </li>
      ))}
    </ol>
  );
}
