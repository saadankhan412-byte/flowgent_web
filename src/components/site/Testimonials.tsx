import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeader } from "./Services";

const reviews = [
  {
    quote:
      "Flowgent shipped our new site in weeks, not months. The design felt like ours from day one, and the launch moved every metric we care about.",
    name: "Sarah Malik",
    role: "COO, Northwind",
  },
  {
    quote:
      "A rare mix of taste and engineering. Their team plugged into ours seamlessly and delivered a Shopify build we're genuinely proud of.",
    name: "Daniel Okoye",
    role: "Founder, Lumen",
  },
  {
    quote:
      "The AI automations they built cut our ops workload in half. Clear communication, senior team, zero drama.",
    name: "Amelia Cheng",
    role: "Head of Ops, Vertex",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const r = reviews[i] ?? reviews[0]!;
  const next = () => setI((v) => (v + 1) % reviews.length);
  const prev = () => setI((v) => (v - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Testimonials" title="What clients say about working with us" />

        <div className="mt-14 relative rounded-3xl bg-navy text-white p-10 md:p-16 overflow-hidden shadow-[var(--shadow-elegant)]">
          <div aria-hidden className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-25" style={{ background: "var(--brand-cyan)" }} />
          <Quote className="text-cyan opacity-60" size={38} />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-6 text-2xl md:text-3xl font-display leading-snug max-w-4xl"
            >
              "{r.quote}"
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan to-aqua" />
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-sm text-white/60">{r.role}</div>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={12} className="fill-cyan text-cyan" />)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={prev} aria-label="Previous" className="w-10 h-10 rounded-full border border-white/20 grid place-items-center hover:bg-white/10 transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button onClick={next} aria-label="Next" className="w-10 h-10 rounded-full border border-white/20 grid place-items-center hover:bg-white/10 transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
