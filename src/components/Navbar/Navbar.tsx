import { useEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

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
        open ? "bg-[#030712]/95 md:bg-black/20" : "bg-black/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" aria-label="GA. Back to top" className="text-2xl font-bold tracking-wider">
          <span className="text-cyan-400">GA</span>.
        </a>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="hover:text-cyan-400 transition">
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
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className="block py-3 hover:text-cyan-400 transition"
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
