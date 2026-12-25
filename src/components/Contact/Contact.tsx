import { useState } from "react";
import { cvFile, links, profile } from "../../data/portfolio";
import Section from "../Section/Section";

export default function Contact() {
  const [status, setStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setStatus("Email address copied");
    } catch {
      setStatus("Couldn't copy. Please select the address instead.");
    }
  };

  return (
    <Section id="contact" title="Contact">
      <p className="text-2xl leading-snug font-semibold tracking-tight text-balance sm:text-3xl">
        {profile.availability}.
      </p>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-400">
        Whether it's a role, a research idea or a RAG system that needs building, email is the quickest way to
        reach me.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={`mailto:${links.email}`}
          className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          {links.email}
        </a>
        <a
          href={cvFile}
          download
          className="rounded-lg border border-white/25 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
        >
          Download CV
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="cursor-pointer rounded-lg border border-white/25 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
        >
          Copy address
        </button>
        <p role="status" className="text-gray-300">
          {status}
        </p>
      </div>
    </Section>
  );
}
