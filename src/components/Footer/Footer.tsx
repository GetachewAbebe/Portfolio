import { links, profile } from "../../data/portfolio";

const year = new Date().getFullYear();
const profiles = [
  { label: "Online CV", href: links.cv },
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "Medium", href: links.medium },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-gray-400">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-4">
        {/* The page is prerendered, so the built year can differ from the visitor's. */}
        <p suppressHydrationWarning>
          © {year} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {profiles.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan-400"
              >
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#home" className="transition hover:text-cyan-400">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
