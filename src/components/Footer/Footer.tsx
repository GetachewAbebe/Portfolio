const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-gray-400">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-4">
        {/* The page is prerendered, so the built year can differ from the visitor's. */}
        <p suppressHydrationWarning>© {year} Getachew Abebe</p>
        <a href="#home" className="hover:text-cyan-400 transition">
          Back to top
        </a>
      </div>
    </footer>
  );
}
