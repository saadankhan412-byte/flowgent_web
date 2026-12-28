import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Globe, ShoppingBag, Bot, TrendingUp, ArrowUpRight, AppWindow } from "lucide-react";
import { ServiceVisual, type ServiceVisualKind } from "./ServiceVisual";

const services = [
  {
    icon: AppWindow,
    number: "01",
    title: "Custom Softwares",
    to: "/services/custom-softwares",
    desc: "Tailored business software built around the way your company actually works.",
    bullets: ["CRM and ERP systems", "Management systems and dashboards", "Business workflow automation"],
    visual: "software" as ServiceVisualKind,
  },
  {
    icon: Globe,
    number: "02",
    title: "Website Development",
    to: "/services/website-development",
    desc: "Custom business websites built for clarity, speed and a professional web presence.",
    bullets: ["Responsive design", "Modern interfaces", "Custom functionality"],
    visual: "website" as ServiceVisualKind,
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Digital Marketing",
    to: "/services/digital-marketing",
    desc: "Digital presence and campaign support that grow brand visibility and audience reach.",
    bullets: ["Brand visibility", "Content-led growth", "Campaign support"],
    visual: "marketing" as ServiceVisualKind,
  },
  {
    icon: ShoppingBag,
    number: "04",
    title: "E-Commerce Store Setup",
    to: "/services/ecommerce-store-setup",
    desc: "Online stores structured around clear product presentation and easy buying journeys.",
    bullets: ["Store structure", "Product presentation", "Conversion-friendly layout"],
    visual: "commerce" as ServiceVisualKind,
  },
  {
    icon: Bot,
    number: "05",
    title: "AI Automation & Services",
    to: "/services/ai-automation-services",
    desc: "Practical automation for repetitive work, built around how your business already operates.",
    bullets: ["Workflow automation", "AI-assisted processes", "Custom solutions"],
    visual: "automation" as ServiceVisualKind,
  },
] as const;

export function Services() {
  return (
    <section id="services" className="py-28 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="What we do"
          title="Services engineered for modern businesses"
          desc="Five disciplines. One dedicated senior team. Every engagement is designed to move a metric that matters."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`${i === 0 ? "md:col-span-2 " : ""}group relative rounded-3xl border border-border bg-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:shadow-[var(--shadow-elegant)]`}
            >
              <div className="relative rounded-[calc(1.5rem-1px)] bg-white p-7 h-full overflow-hidden">
                <div
                  aria-hidden
                  className="absolute -inset-px rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "radial-gradient(400px circle at var(--x,50%) 0%, color-mix(in oklch, var(--brand-cyan) 18%, transparent), transparent 60%)" }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-navy text-white grid place-items-center shadow-[var(--shadow-elegant)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                      <s.icon size={20} />
                    </div>
                    <span className="text-xs font-medium tracking-[0.2em] text-navy/30">{s.number}</span>
                  </div>
                   <div className="mt-6"><ServiceVisual kind={s.visual} compact /></div>
                  <h3 className="mt-5 text-xl font-semibold text-navy transition-colors duration-300 group-hover:text-navy-soft">{s.title}</h3>
                  <p className="mt-2 text-sm text-subtle leading-relaxed">{s.desc}</p>
                  <ul className="mt-5 space-y-1.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="text-xs text-navy/70 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-cyan" />{b}
                      </li>
                    ))}
                  </ul>
                  <span aria-hidden className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-navy">
                    Learn More <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <Link
                  to={s.to}
                  aria-label={`Learn more about ${s.title}`}
                  className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
                />
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, desc, light = false }: { eyebrow: string; title: string; desc?: string; light?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ duration: 0.42 }}
      className="max-w-2xl"
    >
      <div className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] ${light ? "text-cyan" : "text-navy/60"}`}>
        <span className="w-6 h-px bg-current" />{eyebrow}
      </div>
      <h2 className={`mt-4 text-3xl md:text-5xl font-semibold leading-[1.1] ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {desc && <p className={`mt-4 text-base ${light ? "text-white/70" : "text-subtle"}`}>{desc}</p>}
    </motion.div>
  );
}
