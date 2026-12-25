import { useEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { useActiveSection } from "./useActiveSection";

const links = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];
const sectionIds = links.map(({ id }) => id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/10 ${
        open ? "bg-[#030712]/95 md:bg-[#030712]/80" : "bg-[#030712]/80"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 xl:px-0 py-5 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" aria-label="GA. Back to top" className="text-2xl font-bold tracking-wider">
          <span className="text-cyan-400">GA</span>.
        </a>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className="transition hover:text-cyan-400 aria-[current]:text-cyan-400"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden -m-2 p-2 text-2xl text-gray-300 hover:text-cyan-400 transition cursor-pointer"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {/* Mobile navigation */}
      <ul
        id="mobile-menu"
        className={`${open ? "block" : "hidden"} md:hidden border-t border-white/10 px-6 py-2 text-gray-300`}
      >
        {links.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="block py-3 transition hover:text-cyan-400 aria-[current]:text-cyan-400"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
