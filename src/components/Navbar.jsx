import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12 py-5 transition-all duration-500 ${
        scrolled
          ? "bg-bg/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <a
        href="#"
        className="font-mono text-accent text-xs tracking-widest uppercase hover:opacity-70 transition-opacity"
      >
        websitedeveloper.ke
      </a>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-10">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="font-mono text-muted text-[0.72rem] tracking-widest uppercase relative group transition-colors hover:text-light"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        className="hidden md:inline-flex items-center gap-2 bg-accent text-bg font-mono text-[0.7rem] tracking-widest uppercase px-5 py-2.5 rounded-sm hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(212,245,60,0.3)] transition-all duration-200"
      >
        Hire Me <span>→</span>
      </a>

      {/* Mobile menu button */}
      <button className="md:hidden text-muted font-mono text-xs tracking-widest uppercase">
        Menu
      </button>
    </nav>
  );
}