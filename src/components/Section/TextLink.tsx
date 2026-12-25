import type { ReactNode } from "react";

/** A link to another site, opened in a new tab. `about` names the project for screen readers. */
export default function TextLink({
  href,
  about,
  children,
}: {
  href: string;
  about: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition hover:decoration-cyan-400"
    >
      {children}
      <span className="sr-only"> for {about} (opens in a new tab)</span>
    </a>
  );
}
