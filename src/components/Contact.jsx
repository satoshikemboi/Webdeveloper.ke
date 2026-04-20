import { useReveal } from "../hooks/useReveal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp, faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const contactLinks = [
  { icon: faEnvelope, label: "satoshikemboi@gmail.com", href: "mailto:satoshikemboi@gmail.com" },
  { icon: faPhone, label: "+254 759306105", href: "tel:+254759306105" },
  { icon: faWhatsapp, label: "WhatsApp", href: "https://wa.me/254759306105" },
  { icon: faGithub, label: "GitHub", href: "https://github.com/satoshikemboi" },
  { icon: faLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/felix-kemboi-33b757369/" },
];

export default function Contact() {
  const ref = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className="border-t border-border px-8 md:px-12 py-36 relative overflow-hidden text-center"
    >
      {/* Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-accent/[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-accent/[0.06] blur-[80px] pointer-events-none" />

      {/* Rotating ring decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-accent/5 rounded-full animate-spin-slow pointer-events-none hidden lg:block" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-accent/[0.03] rounded-full animate-[spin_35s_linear_reverse_infinite] pointer-events-none hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="reveal font-mono text-[0.65rem] text-accent tracking-[0.18em] uppercase mb-4">
          Get In Touch
        </div>

        <h2 className="reveal font-display font-extrabold leading-[0.92] tracking-[-0.04em] text-[clamp(3rem,8vw,6rem)] mb-6">
          Let's build
          <br />
          <span className="text-accent">something</span>
          <br />
          great.
        </h2>

        <p className="reveal font-mono text-sm text-muted mb-12">
          Open to freelance projects, long-term contracts, and full-time roles.
        </p>

        {/* Contact buttons */}
        <div className="reveal flex flex-wrap gap-2.5 justify-center">
          {contactLinks.map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              data-hover
              className="inline-flex items-center gap-2 font-mono text-sm text-muted tracking-widest border border-border px-4 py-3 rounded-sm hover:text-accent hover:border-accent/40 hover:bg-accent/5 hover:-translate-y-0.5 transition-all duration-200"
            >
              <FontAwesomeIcon icon={icon} className="w-3.5 h-3.5" />
              {label}
            </a>
          ))}
        </div>

        {/* Big email CTA */}
        <div className="reveal mt-16">
          <a
            href="mailto:satoshikemboi@gmail.com"
            data-hover
            className="inline-flex items-center gap-3 bg-accent text-bg font-display font-bold text-lg px-10 py-5 rounded-sm hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(212,245,60,0.35)] transition-all duration-300 group"
          >
            Start a Project
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}