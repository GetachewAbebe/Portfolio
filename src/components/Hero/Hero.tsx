import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa6";
import { cvFile, links, profile } from "../../data/portfolio";
import ParticlesBackground from "../Background/ParticlesBackground";

const profiles = [
  { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedin },
  { label: "GitHub", href: links.github, Icon: FaGithub },
  { label: "Medium", href: links.medium, Icon: FaMedium },
];

export default function Hero() {
  return (
    <section id="home" className="relative px-6 pt-28 pb-16 lg:pt-40 lg:pb-24">
      <ParticlesBackground />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <img
          src="./profile.webp"
          alt="Getachew Abebe"
          width={640}
          height={640}
          fetchPriority="high"
          className="h-32 w-32 rounded-full border-2 border-cyan-400 object-cover sm:h-40 sm:w-40 lg:order-last lg:h-80 lg:w-80"
        />

        <div>
          <p className="text-cyan-400">{profile.role}</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">{profile.name}</h1>
          <p className="mt-5 max-w-2xl text-2xl leading-snug text-balance text-gray-100 sm:text-3xl">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              View projects
            </a>
            <a
              href={cvFile}
              download
              className="rounded-lg border border-white/25 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Download CV
            </a>
            <ul className="-ml-3 flex gap-1 sm:ml-0">
              {profiles.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="block p-3 text-xl text-gray-300 transition hover:text-cyan-400"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
