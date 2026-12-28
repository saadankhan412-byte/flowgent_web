import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeader } from "./Services";

const faqs = [
  { q: "How long does a typical project take?", a: "Most marketing sites launch in 3-6 weeks. Shopify stores and product apps typically run 6-12 weeks depending on scope." },
  { q: "Do you work with startups and enterprises?", a: "Yes. We work with early-stage founders through to established enterprise teams, adapting our process to your stage." },
  { q: "Can you handle design and development?", a: "Every engagement is delivered by a single senior team covering strategy, design, engineering and launch." },
  { q: "Do you offer ongoing support after launch?", a: "Yes - retainer support, growth experiments and product iteration are all available post-launch." },
  { q: "How much does a project cost?", a: "Pricing is scoped per engagement. Book a free consultation and we'll share a transparent proposal within a few days." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 bg-white">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader eyebrow="FAQ" title="Answers before you ask" />

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="rounded-2xl border border-navy/10 bg-white overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left p-5"
                >
                  <span className="font-medium text-navy">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="w-8 h-8 rounded-full grid place-items-center bg-navy/5 text-navy">
                    <Plus size={16} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm text-subtle leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
