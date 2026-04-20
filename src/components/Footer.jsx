const navLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ];
  
  export default function Footer() {
    return (
      <footer className="border-t border-border px-8 md:px-12 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#"
            className="font-mono text-[0.72rem] text-muted tracking-widest uppercase hover:text-accent transition-colors"
          >
            websitedeveloper.ke
          </a>
  
          {/* Nav links */}
          <nav className="flex gap-6">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-mono text-[0.65rem] text-muted tracking-widest uppercase hover:text-light transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
  
          {/* Right text */}
          <div className="font-mono text-[0.65rem] text-muted flex items-center gap-1.5">
            <span>© 2026</span>
            <span className="text-border">·</span>
            <span>Designed & Built in Nairobi</span>
            <span>🇰🇪</span>
          </div>
        </div>
      </footer>
    );
  }