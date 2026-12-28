import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionLink } from "@/components/site/SectionLink";

const services = ["Web Development", "Shopify", "AI Automation", "Digital Marketing"];
const company = [
  { label: "Services", section: "services", to: null },
  { label: "Projects", section: null, to: "/projects" as const },
  { label: "Gallery", section: null, to: "/gallery" as const },
  { label: "Process", section: "process", to: null },
  { label: "About", section: "about", to: null },
  { label: "Contact", section: "contact", to: null },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/brand/flowgent-mark.png"
                alt="Flowgent Labs"
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover ring-1 ring-white/10"
              />
              <span className="text-white font-display font-semibold text-lg">Flowgent Labs</span>
            </div>
            <p className="mt-4 text-white/60 max-w-sm">
              Providing digital solutions. Websites, Shopify, AI automation and marketing - engineered for growth.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="https://wa.me/923356487175" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-white/10 transition-colors" aria-label="WhatsApp"><MessageCircle size={16} /></a>
              <a href="https://instagram.com/flowgentlabs" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-white/10 transition-colors" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="https://facebook.com/flowgentlabs" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-white/10 transition-colors" aria-label="Facebook"><Facebook size={16} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2">
              {services.map((s) => (
                <li key={s}><SectionLink section="services" className="text-sm text-white/60 hover:text-white transition-colors">{s}</SectionLink></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2">
              {company.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className="text-sm text-white/60 hover:text-white transition-colors">{l.label}</Link>
                  ) : (
                    <SectionLink section={l.section ?? "home"} className="text-sm text-white/60 hover:text-white transition-colors">{l.label}</SectionLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 Flowgent Labs. All Rights Reserved.</p>
          <p>Built with craft in Space Grotesk × Inter.</p>
        </div>
      </div>
    </footer>
  );
}
