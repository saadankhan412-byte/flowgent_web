import { motion } from "framer-motion";
import { SectionHeader } from "./Services";
import { Search, Map, Palette, Code2, TestTube, Rocket } from "lucide-react";

const steps = [
  { icon: Search, title: "Discovery", desc: "Understand goals, users and constraints." },
  { icon: Map, title: "Planning", desc: "Roadmap, scope and architecture." },
  { icon: Palette, title: "Design", desc: "System-driven UI and prototypes." },
  { icon: Code2, title: "Development", desc: "Ship in small, reviewable slices." },
  { icon: TestTube, title: "Testing", desc: "QA, performance and accessibility." },
  { icon: Rocket, title: "Launch", desc: "Deploy, monitor and iterate." },
];

export function Process() {
  return (
    <section id="process" className="py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Our process"
          title="A calm, senior-led delivery loop"
          desc="Six focused stages built to remove friction and keep momentum from first call to launch."
        />

        <div className="mt-16 relative">
          {/* connector line */}
          <div className="hidden lg:block absolute left-0 right-0 top-10 h-px" style={{ background: "linear-gradient(to right, transparent, color-mix(in oklch, var(--navy) 15%, transparent), transparent)" }} />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative"
              >
                <div className="relative w-20 h-20 mx-auto rounded-2xl bg-white border border-navy/8 grid place-items-center shadow-sm">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-navy text-white">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <s.icon className="text-navy" size={26} />
                </div>
                <div className="mt-5 text-center">
                  <div className="font-semibold text-navy">{s.title}</div>
                  <div className="mt-1 text-xs text-subtle leading-relaxed">{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
