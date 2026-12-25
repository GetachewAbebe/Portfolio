import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { cvFile, links } from "../../data/portfolio";
import Section from "../Section/Section";

const profiles = [
  { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedin },
  { label: "GitHub", href: links.github, Icon: FaGithub },
  { label: "Medium", href: links.medium, Icon: FaMedium },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro="I'm open to AI/ML roles and research collaborations. Email is the best way to reach me."
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href={`mailto:${links.email}`}
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-cyan-500 px-6 py-4 font-semibold text-slate-950 hover:bg-cyan-400 transition"
        >
          <HiOutlineMail className="text-xl" aria-hidden="true" />
          {links.email}
        </a>
        <a
          href={cvFile}
          download
          className="rounded-xl border border-cyan-500 px-6 py-4 text-center hover:bg-cyan-500/10 transition"
        >
          Download CV
        </a>
      </div>

      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
        {profiles.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition"
            >
              <Icon className="text-xl" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
