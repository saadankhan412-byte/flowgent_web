import { motion } from "framer-motion";
import { SectionHeader } from "./Services";
import { Building2, HeartPulse, UtensilsCrossed, Rocket, GraduationCap, Briefcase, ShoppingCart } from "lucide-react";

const industries = [
  { icon: Building2, name: "Real Estate" },
  { icon: HeartPulse, name: "Healthcare" },
  { icon: UtensilsCrossed, name: "Restaurants" },
  { icon: Rocket, name: "Startups" },
  { icon: GraduationCap, name: "Education" },
  { icon: Briefcase, name: "Corporate" },
  { icon: ShoppingCart, name: "E-commerce" },
];

export function Industries() {
  return (
    <section className="py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Industries"
          title="Trusted across seven verticals"
        />
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {industries.map((it, i) => (
            <motion.div
              key={it.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group rounded-2xl p-5 border border-navy/8 hover:border-navy transition-all hover:-translate-y-1 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-xl grid place-items-center bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white transition-colors">
                <it.icon size={20} />
              </div>
              <div className="mt-3 text-sm font-medium text-navy">{it.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
