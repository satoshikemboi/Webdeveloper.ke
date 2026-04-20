import { useReveal } from "../hooks/useReveal";

const services = [
  {
    num: "01",
    icon: "⚡",
    name: "Web Development",
    desc: "Custom websites and web apps built with modern frameworks. Fast, accessible, and built to scale from day one.",
    tags: ["React", "Django", "Node.js"],
  },
  {
    num: "02",
    icon: "🛒",
    name: "E-Commerce Stores",
    desc: "Full-featured online stores with M-Pesa integration, inventory management, and conversion-focused design.",
    tags: ["WooCommerce", "M-Pesa", "Stripe", "Paystack"],
  },
  {
    num: "03",
    icon: "✦",
    name: "UI/UX Design",
    desc: "Figma to code — clean, intuitive interfaces that delight users and drive meaningful engagement.",
    tags: ["Figma", "Tailwind", "Framer"],
  },
  {
    num: "04",
    icon: "🔌",
    name: "API Development",
    desc: "RESTful and GraphQL APIs, third-party integrations, and backend systems powering your business logic.",
    tags: ["REST", "GraphQL", "Third-Party APIs"],
  },
  {
    num: "05",
    icon: "☁️",
    name: "SEO & Performance",
    desc: "Optimized for speed, search engines, and user experience. Fast load times, semantic markup, and best practices.",
    tags: ["Google Search Console", "Google Analytics", "Performance Audits"],
  },
  {
    num: "06",
    icon: "🔧",
    name: "Maintenance & Support",
    desc: "Ongoing support packages, performance audits, and security updates keeping your site running perfectly.",
    tags: ["Audit", "Support", "Security"],
  },
];

export default function Services() {
  const ref = useReveal();

  return (
    <section id="services" ref={ref} className="border-t border-border px-8 md:px-12 py-28">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <div className="reveal font-mono text-[0.65rem] text-accent tracking-[0.18em] uppercase mb-3">
            What I Do
          </div>
          <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.025em] leading-[1.05]">
            Services
          </h2>
        </div>
        <p className="reveal font-mono text-sm text-muted leading-7 max-w-xs md:text-right">
          End-to-end digital solutions crafted with precision and purpose.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-sm overflow-hidden">
        {services.map((s) => (
          <div
            key={s.num}
            data-hover
            className="reveal relative bg-bg p-8 group overflow-hidden hover:bg-surface transition-colors duration-300"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 bg-accent/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Top row */}
            <div className="flex items-start justify-between mb-6">
              <span className="font-mono text-[0.6rem] text-accent tracking-[0.15em]">
                {s.num}
              </span>
              <span className="text-2xl">{s.icon}</span>
            </div>

            <h3 className="font-display font-semibold text-lg tracking-[-0.01em] mb-3 group-hover:text-accent transition-colors duration-300">
              {s.name}
            </h3>
            <p className="font-mono text-[0.76rem] text-muted leading-7 mb-6">
              {s.desc}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {s.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[0.6rem] text-muted border border-border px-2 py-0.5 rounded-full tracking-wide group-hover:border-accent/25 transition-colors duration-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Arrow */}
            <span className="block text-muted text-lg group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
              ↗
            </span>

            {/* Corner line decoration */}
            <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}