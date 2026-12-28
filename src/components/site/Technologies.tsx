import { motion } from "framer-motion";
import { SectionHeader } from "./Services";

const tech = [
  "React", "Next.js", "Node.js", "Tailwind CSS", "Shopify",
  "WordPress", "Firebase", "OpenAI", "n8n", "Figma",
];

export function Technologies() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Stack"
          title="Modern, proven, future-friendly"
          desc="We choose tools that ship fast, scale predictably and stay maintainable - no framework tourism."
        />

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {tech.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group aspect-square rounded-2xl bg-white border border-navy/8 grid place-items-center hover:border-cyan/60 hover:shadow-[var(--shadow-glow)] transition-all hover:-translate-y-1"
            >
              <div className="text-center px-3">
                <div className="w-10 h-10 mx-auto rounded-xl bg-navy/5 group-hover:bg-navy transition-colors grid place-items-center text-navy group-hover:text-white font-display font-bold">
                  {t.slice(0, 2)}
                </div>
                <div className="mt-3 text-sm font-medium text-navy">{t}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
