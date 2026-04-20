import { useEffect, useState } from "react";

const codeLines = [
  { parts: [{ cls: "code-cm", t: "// websitedeveloper.ke" }] },
  { parts: [] }, // empty line
  {
    parts: [
      { cls: "code-kw", t: "const " },
      { cls: "code-fn", t: "developer" },
      { cls: "", t: " = {" },
    ],
  },
  { parts: [{ cls: "", t: "\u00a0 name: " }, { cls: "code-str", t: '"WDK.ke"' }, { cls: "", t: "," }] },
  { parts: [{ cls: "", t: "\u00a0 stack: [" }, { cls: "code-str", t: '"React"' }, { cls: "", t: ", " }, { cls: "code-str", t: '"Node"' }, { cls: "", t: "]," }] },
  { parts: [{ cls: "", t: "\u00a0 years: " }, { cls: "code-num", t: "3" }, { cls: "", t: "," }] },
  { parts: [{ cls: "", t: "\u00a0 available: " }, { cls: "code-num", t: "true" }, { cls: "", t: "," }] },
  { parts: [{ cls: "", t: "\u00a0 location: " }, { cls: "code-str", t: '"Nairobi, KE"' }] },
  { parts: [{ cls: "", t: "}" }], blink: true },
];

const stats = [
  { number: "10+", label: "Projects" },
  { number: "3yr", label: "Experience" },
  { number: "100%", label: "Satisfaction" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => setMounted(true), 80);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-16 px-8 md:px-12 pt-32 pb-16 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,black,transparent)]" />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] animate-glow-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[100px] pointer-events-none" />

      {/* ── LEFT ── */}
      <div className="relative z-10">
        {/* Available badge */}
        <div
          className={`inline-flex items-center gap-2 font-mono text-[0.68rem] text-accent tracking-widest uppercase border border-accent/30 px-3 py-1.5 rounded-sm mb-8 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-blink" />
          Available for freelance · Nairobi, KE
        </div>

        {/* Headline */}
        <h1
          className={`font-display font-extrabold leading-[0.93] tracking-[-0.035em] text-[clamp(3.2rem,7vw,6rem)] mb-6 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <span className="block text-light">Crafting</span>
          <span className="block text-accent">Digital</span>
          <span className="block text-light">Experiences</span>
        </h1>

        {/* Description */}
        <p
          className={`font-mono text-sm text-muted leading-7 max-w-sm mb-10 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          Full-stack developer building high-performance web applications,
          e-commerce platforms, and custom digital solutions across Kenya and
          beyond.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-wrap items-center gap-4 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "550ms" }}
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-accent text-bg font-mono text-[0.72rem] tracking-widest uppercase px-6 py-3.5 rounded-sm hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(212,245,60,0.3)] transition-all duration-200"
          >
            View Projects <span>→</span>
          </a>
          <a
            href="#contact"
            className="font-mono text-muted text-[0.72rem] tracking-widest uppercase pb-0.5 border-b border-border hover:text-light hover:border-muted transition-all duration-200"
          >
            Let's Talk ↗
          </a>
        </div>

        {/* Marquee strip */}
        <div className="mt-14 overflow-hidden border-t border-border pt-6">
          <div className="flex gap-8 font-mono text-[0.65rem] text-muted tracking-widest uppercase animate-[marquee_20s_linear_infinite] whitespace-nowrap w-max">
            {["React", "Next.js", "Node.js", "Laravel", "Vue.js", "PostgreSQL", "AWS", "Tailwind", "M-Pesa API", "Figma → Code",
              "React", "Next.js", "Node.js", "Laravel", "Vue.js", "PostgreSQL", "AWS", "Tailwind", "M-Pesa API", "Figma → Code"
            ].map((t, i) => (
              <span key={i} className="flex items-center gap-8">
                {t} <span className="text-accent">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT — Code Card ── */}
      <div
        className={`relative z-10 flex justify-center lg:justify-end transition-all duration-700 ${
          mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
        style={{ transitionDelay: "700ms" }}
      >
        <div className="w-full max-w-sm">
          {/* Terminal card */}
          <div className="bg-surface border border-border rounded-md overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
            {/* Title bar */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-[#0e0e0e]">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-auto font-mono text-[0.62rem] text-muted">developer.js</span>
            </div>

            {/* Code */}
            <div className="p-5 font-mono text-[0.76rem] leading-[1.9]">
              {codeLines.map((line, i) => (
                <div key={i} className="text-light/80">
                  {line.parts.length === 0 ? (
                    <span>&nbsp;</span>
                  ) : (
                    line.parts.map((p, j) => (
                      <span key={j} className={p.cls}>
                        {p.t}
                      </span>
                    ))
                  )}
                  {line.blink && (
                    <span className="inline-block w-0.5 h-3.5 bg-accent ml-0.5 align-middle animate-blink" />
                  )}
                </div>
              ))}
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 border-t border-border divide-x divide-border">
              {stats.map(({ number, label }) => (
                <div key={label} className="py-4 text-center">
                  <div className="font-display font-bold text-xl text-accent leading-none mb-1">
                    {number}
                  </div>
                  <div className="font-mono text-[0.6rem] text-muted tracking-widest uppercase">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-bg border border-accent/30 rounded-sm px-3 py-2 font-mono text-[0.65rem] text-accent tracking-widest shadow-[0_0_30px_rgba(212,245,60,0.15)]">
            🇰🇪 Nairobi, Kenya
          </div>

          {/* Decorative corner frame */}
          <div className="absolute -top-3 -right-3 w-20 h-20 border-t border-r border-accent/20 rounded-sm pointer-events-none" />
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[0.6rem] text-muted tracking-[0.15em] uppercase transition-all duration-700 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "1200ms" }}
      >
        <span>Scroll</span>
        <div className="relative w-px h-10 overflow-hidden bg-border">
          <div className="absolute w-px h-full bg-accent top-[-100%] animate-scroll-line" />
        </div>
      </div>
    </section>
  );
}