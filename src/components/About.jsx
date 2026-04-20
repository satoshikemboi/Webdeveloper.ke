import { useReveal } from "../hooks/useReveal";

const skills = [
  "React /Javascript ", "Node.js / Express", "Django / Flask / Python", "Vue.js / Nuxt",
  "MySQL / PostgreSQL", "MongoDB", "Tailwind CSS", "AWS / DigitalOcean",
  "WooCommerce", "Figma → Code",
];

export default function About() {
  const ref = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className="relative border-t border-border px-8 md:px-12 py-28 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center overflow-hidden"
    >
      {/* Subtle mesh */}
      <div className="absolute inset-0 mesh-gradient pointer-events-none" />

      {/* ── Image / Avatar ── */}
      <div className="reveal relative max-w-xs mx-auto lg:mx-0">
        {/* Frame */}
        <div className="relative aspect-[3/4] bg-surface border border-border rounded-sm overflow-hidden">
          {/* Initials placeholder */}
          <img
            src="/wdk11.png"
            alt="Profile"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />

          {/* Scanline overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
            }}
          />

          {/* Corner accent */}
          <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-accent/60" />
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-accent/60" />

          {/* Status badge */}
          <div className="absolute bottom-4 left-4 right-4 bg-bg/80 backdrop-blur-sm border border-border rounded-sm px-3 py-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-blink" />
            <span className="font-mono text-[0.6rem] text-muted tracking-widest uppercase">
              Open to opportunities
            </span>
          </div>
        </div>

        {/* Decorative offset frame */}
        <div className="absolute -bottom-4 -right-4 w-3/5 h-3/5 border border-accent/15 rounded-sm pointer-events-none" />

        {/* Experience pill */}
        <div className="absolute -top-4 -right-6 bg-accent text-bg font-display font-bold text-sm px-4 py-2 rounded-sm shadow-[0_8px_24px_rgba(212,245,60,0.4)] rotate-3">
          3+ Years
        </div>
      </div>

      {/* ── Content ── */}
      <div>
        <div className="reveal font-mono text-[0.65rem] text-accent tracking-[0.18em] uppercase mb-3">
          About Me
        </div>
        <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.025em] mb-6">
          Building the web,<br />one pixel at a time.
        </h2>
        <p className="reveal font-mono text-sm text-muted leading-8 mb-8">
          I'm a{" "}
          <span className="text-light">full-stack developer</span> based in
          Nairobi with 6+ years delivering robust, scalable web solutions. From{" "}
          <span className="text-light">SaaS platforms</span> to e-commerce
          stores and corporate sites, I bring clean code and sharp design
          thinking to every project.
          <br />
          <br />I work closely with startups, SMEs, and agencies across Kenya
          and East Africa — turning ideas into polished digital products that{" "}
          <span className="text-light">actually convert</span>.
        </p>

        {/* Skills */}
        <div className="reveal grid grid-cols-2 gap-2">
          {skills.map((skill) => (
            <div
              key={skill}
              data-hover
              className="flex items-center gap-2 font-mono text-[0.72rem] text-muted border border-border px-3 py-2.5 rounded-sm hover:border-accent/40 hover:text-light hover:bg-accent/5 transition-all duration-200 group"
            >
              <span className="text-accent text-[0.55rem] group-hover:translate-x-0.5 transition-transform">
                ▸
              </span>
              {skill}
            </div>
          ))}
        </div>

{/* Download CV */}
<div className="reveal mt-8">
  <a
    href="https://docs.google.com/document/d/1R2jaBtU61eaCymsmcxHGZAUdWw6memHmu9MBauw8lzA/export?format=pdf"
    target="_blank" 
    rel="noopener noreferrer"
    download="Felix_Kemboi_CV.pdf"
    className="inline-flex bg-white items-center gap-2 font-mono text-[0.72rem] text-muted tracking-widest uppercase border border-border px-5 py-3 rounded-sm hover:border-accent/40 hover:text-accent hover:bg-accent/5 transition-all duration-200"
  >
    ↓ Download CV
  </a>
</div>
      </div>
    </section>
  );
}