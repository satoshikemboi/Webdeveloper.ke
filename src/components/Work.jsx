import { useReveal } from "../hooks/useReveal";

const projects = [
  {
    index: "01",
    name: "FxBrokers.co.ke",
    url: "https://fxbrokers.co.ke",
    type: "Review Website",
    tags: ["React", "Express", "EmailJS"],
    year: "2026",
    color: "#d4f53c",
  },
  {
    index: "02",
    name: "FxBrokers.ng",
    url: "https://fxbrokers.vercel.app",
    type: "Financial Consultancy",
    tags: ["React", "Node.js", "Stripe"],
    year: "2025",
    color: "#82aaff",
  },
  {
    index: "03",
    name: "Autowrapnshield",
    url: "https://autowrap.netlify.app",
    type: "Wrapping Company",
    tags: ["Node.js", "React", "MongoDB"],
    year: "2023",
    color: "#c792ea",
  },
  {
    index: "04",
    name: "Autowraps",
    url: "https://autowraps.netlify.app",
    type: "Wrapping Company",
    tags: ["React", "PostgreSQL", "AWS"],
    year: "2023",
    color: "#c3e88d",
  },
];

export default function Work() {
  const ref = useReveal();

  return (
    <section id="work" ref={ref} className="border-t border-border px-8 md:px-12 py-28">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <div className="reveal font-mono text-[0.65rem] text-accent tracking-[0.18em] uppercase mb-3">
            Portfolio
          </div>
          <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.025em] leading-[1.05]">
            Selected Work
          </h2>
        </div>
        <a
          href="#contact"
          className="reveal font-mono text-muted text-[0.72rem] tracking-widest uppercase border-b border-border pb-0.5 self-start md:self-auto hover:text-light hover:border-muted transition-all"
        >
          Get In Touch →
        </a>
      </div>

      {/* Projects list */}
      <div className="divide-y divide-border border-t border-border">
        {projects.map((p, i) => (
          <a
            key={p.index}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="reveal group flex flex-col sm:flex-row sm:items-center gap-4 py-6 relative transition-all duration-300 hover:px-4"
            style={{ transitionDelay: `${i * 60}ms` }}
            data-hover
          >
            {/* Hover background */}
            <div className="absolute inset-0 bg-accent/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm pointer-events-none" />

            {/* Left color indicator */}
            <div
              className="absolute left-0 top-0 bottom-0 w-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: p.color }}
            />

            {/* Index */}
            <span className="font-mono text-[0.6rem] text-muted tracking-widest min-w-[2rem] shrink-0 group-hover:text-accent transition-colors">
              {p.index}
            </span>

            {/* Name + type */}
            <div className="flex-1 min-w-0">
              <div className="font-display font-semibold text-xl tracking-[-0.02em]">
                <span className="text-light group-hover:text-accent transition-colors duration-300">
                  {p.name}
                </span>
                <span className="font-mono font-normal text-sm text-muted ml-3 hidden sm:inline">
                  — {p.type}
                </span>
              </div>
              <div className="font-mono text-xs text-muted mt-0.5 sm:hidden">
                {p.type}
              </div>
            </div>

            {/* Tags */}
            <div className="hidden md:flex gap-1.5 shrink-0">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[0.6rem] text-muted border border-border px-2 py-0.5 rounded-full tracking-wide group-hover:border-accent/25 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Year */}
            <span className="hidden lg:block font-mono text-[0.65rem] text-muted shrink-0 w-10 text-right">
              {p.year}
            </span>

            {/* Arrow */}
            <span
              className="shrink-0 text-lg text-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 ml-auto sm:ml-0"
              style={{ color: undefined }}
            >
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}