import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    initials: "AM",
    name: "Amina Mwangi",
    role: "CEO, Savannah Market",
    quote:
      "Delivered our e-commerce platform ahead of schedule with M-Pesa integrated seamlessly. Sales doubled in the first month. Highly recommended.",
    rating: 5,
    color: "#d4f53c",
  },
  {
    initials: "JK",
    name: "James Kariuki",
    role: "CTO, KenyaSaas",
    quote:
      "Clean code, great communication, and the final product looked even better than our Figma designs. Will definitely work together again.",
    rating: 5,
    color: "#82aaff",
  },
  {
    initials: "FO",
    name: "Faith Otieno",
    role: "MD, Nairobi Realty",
    quote:
      "Our property portal went from concept to launch in 8 weeks. The performance and search functionality exceeded every expectation.",
    rating: 5,
    color: "#c792ea",
  },
  {
    initials: "DN",
    name: "David Ndegwa",
    role: "Founder, AfriHR",
    quote:
      "Turned a complex HR product spec into a beautiful, usable SaaS in record time. The backend architecture is solid and scales perfectly.",
    rating: 5,
    color: "#c3e88d",
  },
];

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section
      id="testimonials"
      ref={ref}
      className="border-t border-border px-8 md:px-12 py-28 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/[0.03] blur-[100px] pointer-events-none" />

      <div className="reveal font-mono text-[0.65rem] text-accent tracking-[0.18em] uppercase mb-3">
        Client Reviews
      </div>
      <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] tracking-[-0.025em] leading-[1.05] mb-16">
        What clients say
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {testimonials.map((t, i) => (
          <div
            key={t.name}
            data-hover
            className="reveal group bg-surface border border-border rounded-sm p-7 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-300 relative overflow-hidden"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            {/* Hover accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: t.color }}
            />

            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <svg
                  key={j}
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill={t.color}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            {/* Quote mark */}
            <div
              className="font-display text-6xl leading-none mb-2 opacity-20"
              style={{ color: t.color }}
            >
              "
            </div>

            {/* Quote text */}
            <p className="font-mono text-[0.8rem] text-muted leading-7 mb-6 -mt-4">
              {t.quote}
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-5 border-t border-border">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-[0.72rem] font-bold shrink-0 border"
                style={{
                  color: t.color,
                  borderColor: t.color + "33",
                  background: t.color + "11",
                }}
              >
                {t.initials}
              </div>
              <div>
                <div className="font-display font-semibold text-sm text-light">
                  {t.name}
                </div>
                <div className="font-mono text-[0.65rem] text-muted">
                  {t.role}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}