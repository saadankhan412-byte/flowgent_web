import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ServiceVisual, type ServiceVisualKind } from "./ServiceVisual";

export type ServiceContent = {
  number: string;
  title: string;
  intro: string;
  overview: string[];
  capabilities: { title: string; desc: string }[];
  whyTitle: string;
  why: string[];
};

export function ServicePage({ content }: { content: ServiceContent }) {
  const visualKinds: Record<string, ServiceVisualKind> = {
    "01": "software",
    "02": "website",
    "03": "marketing",
    "04": "commerce",
    "05": "automation",
  };
  const visualKind = visualKinds[content.number] ?? "website";
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
          <div
            aria-hidden
            className="ambient-glow absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(600px circle at 20% 0%, color-mix(in oklch, var(--brand-cyan) 18%, transparent), transparent 60%)",
            }}
          />
           <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} /> Back to home
            </Link>
            <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-cyan">
              <span className="w-6 h-px bg-current" />
              Service {content.number}
            </div>
            <h1 className="mt-4 max-w-3xl text-4xl md:text-6xl font-semibold leading-[1.05] text-white">
              {content.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/70 leading-relaxed">
              {content.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-navy bg-white hover:bg-cyan transition-all"
              >
                Let's Talk <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/"
                hash="projects"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white border border-white/20 hover:border-cyan/50 transition-all"
              >
                View our work
              </Link>
            </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="hidden lg:block"
            >
              <ServiceVisual kind={visualKind} />
            </motion.div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr_1.2fr] gap-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-navy/60">
                <span className="w-6 h-px bg-current" />
                Overview
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-navy leading-[1.1]">
                What this service covers
              </h2>
            </div>
            <div className="space-y-5">
              {content.overview.map((p) => (
                <p key={p} className="text-base text-subtle leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-navy/60">
              <span className="w-6 h-px bg-current" />
              What we provide
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-navy leading-[1.1]">
              Key capabilities
            </h2>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.capabilities.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="group rounded-3xl bg-white p-7 border border-navy/5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:shadow-[var(--shadow-elegant)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy text-white grid place-items-center transition-transform duration-300 group-hover:scale-110">
                    <Check size={16} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy">{c.title}</h3>
                  <p className="mt-2 text-sm text-subtle leading-relaxed">{c.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why it matters */}
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-[2rem] bg-navy p-10 md:p-14 relative overflow-hidden">
              <div
                aria-hidden
                className="absolute inset-0 opacity-50"
                style={{
                  background:
                    "radial-gradient(500px circle at 85% 10%, color-mix(in oklch, var(--brand-lime, var(--brand-cyan)) 16%, transparent), transparent 60%)",
                }}
              />
              <div className="relative grid lg:grid-cols-2 gap-10">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan">
                    <span className="w-6 h-px bg-current" />
                    Why it matters
                  </div>
                  <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white leading-[1.1]">
                    {content.whyTitle}
                  </h2>
                </div>
                <ul className="space-y-4">
                  {content.why.map((w) => (
                    <li key={w} className="flex gap-3 text-white/75 text-sm leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-28">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-navy">
              Ready to discuss your project?
            </h2>
            <p className="mt-4 text-subtle max-w-xl mx-auto">
              Tell us what you are working on and we will get back to you with a clear,
              practical next step.
            </p>
            <Link
              to="/"
              hash="contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white bg-navy hover:bg-navy/90 transition-all"
            >
              Discuss Your Project <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
