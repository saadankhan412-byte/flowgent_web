import { motion } from "framer-motion";
import { SectionHeader } from "./Services";
import { Palette, Target, Zap, Search, Smartphone, Cpu, Layers, Headphones } from "lucide-react";

const features = [
  { icon: Palette, title: "Premium UI/UX", desc: "Design led by strong systems and strong opinions." },
  { icon: Target, title: "Business Focused", desc: "We ship for outcomes, not vanity metrics." },
  { icon: Zap, title: "Fast Delivery", desc: "Tight sprints with weekly demos and reviews." },
  { icon: Search, title: "SEO Friendly", desc: "Architected for discoverability from day one." },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Pixel-perfect from 320px to 4K displays." },
  { icon: Cpu, title: "AI-Powered Solutions", desc: "Automation and AI agents baked into your stack." },
  { icon: Layers, title: "Modern Technologies", desc: "React, Next.js, TypeScript, Shopify, n8n." },
  { icon: Headphones, title: "Dedicated Support", desc: "One team, one Slack channel, one point of contact." },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionHeader
            eyebrow="Why Flowgent"
            title="A studio built like a product team."
            desc="We combine design craft, senior engineering and growth thinking into a single, senior-led team - so your next launch feels effortless."
          />

          {/* Vector illustration */}
          <div className="mt-10 relative aspect-[4/3] rounded-3xl glass-card overflow-hidden">
            <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--brand-cyan)" />
                  <stop offset="100%" stopColor="var(--brand-aqua)" />
                </linearGradient>
                {/* Soft paper-like surface for cards */}
                <linearGradient id="cardSurface" x1="0" y1="0" x2="0.35" y2="1">
                  <stop offset="0%" stopColor="white" />
                  <stop offset="100%" stopColor="color-mix(in oklch, var(--navy) 5%, white)" />
                </linearGradient>
                {/* Subtle top highlight */}
                <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="white" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="pillDepth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="color-mix(in oklch, var(--navy) 82%, white)" />
                  <stop offset="100%" stopColor="var(--navy)" />
                </linearGradient>
                <radialGradient id="orbDepth" cx="0.35" cy="0.3" r="0.8">
                  <stop offset="0%" stopColor="white" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <filter id="cardShadow" x="-25%" y="-25%" width="150%" height="160%">
                  <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="var(--navy)" floodOpacity="0.12" />
                </filter>
                <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="var(--navy)" floodOpacity="0.16" />
                </filter>
              </defs>

              <circle cx="80" cy="80" r="60" fill="url(#g1)" opacity="0.15" />
              <circle cx="320" cy="220" r="80" fill="var(--brand-lime)" opacity="0.12" />

              {/* Back card */}
              <g filter="url(#cardShadow)">
                <rect x="60" y="60" width="180" height="120" rx="16" fill="url(#cardSurface)" stroke="var(--navy)" strokeOpacity="0.1" />
              </g>
              <rect x="61" y="61" width="178" height="40" rx="15" fill="url(#sheen)" opacity="0.7" />
              <rect x="80" y="82" width="60" height="8" rx="4" fill="var(--navy)" />
              <rect x="80" y="100" width="140" height="6" rx="3" fill="var(--navy)" opacity="0.15" />
              <rect x="80" y="112" width="120" height="6" rx="3" fill="var(--navy)" opacity="0.15" />
              <g filter="url(#softShadow)">
                <rect x="80" y="140" width="70" height="24" rx="8" fill="url(#pillDepth)" />
                <rect x="160" y="140" width="70" height="24" rx="8" fill="url(#g1)" />
              </g>
              <rect x="84" y="143" width="62" height="8" rx="4" fill="white" opacity="0.14" />
              <rect x="164" y="143" width="62" height="8" rx="4" fill="white" opacity="0.28" />

              {/* Front card, layered above for depth */}
              <g filter="url(#cardShadow)">
                <rect x="180" y="140" width="180" height="120" rx="16" fill="url(#cardSurface)" stroke="var(--navy)" strokeOpacity="0.1" />
              </g>
              <rect x="181" y="141" width="178" height="38" rx="15" fill="url(#sheen)" opacity="0.7" />
              <g filter="url(#softShadow)">
                <circle cx="210" cy="170" r="12" fill="url(#g1)" />
              </g>
              <circle cx="210" cy="170" r="12" fill="url(#orbDepth)" />
              <rect x="230" y="164" width="100" height="6" rx="3" fill="var(--navy)" opacity="0.2" />
              <rect x="230" y="176" width="70" height="6" rx="3" fill="var(--navy)" opacity="0.12" />
              <path d="M200 231 Q 260 201 320 231" stroke="var(--navy)" strokeOpacity="0.12" strokeWidth="2" fill="none" strokeDasharray="4 4" />
              <path d="M200 230 Q 260 200 320 230" stroke="var(--brand-cyan)" strokeWidth="2" fill="none" strokeDasharray="4 4" />
            </svg>
          </div>
        </div>

        <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <motion.li
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-2xl p-5 bg-white border border-navy/8 hover:border-navy/20 hover:shadow-[var(--shadow-elegant)] transition-all"
            >
              <div className="w-10 h-10 rounded-xl grid place-items-center bg-navy/5 text-navy group-hover:bg-navy group-hover:text-white transition-colors">
                <f.icon size={18} />
              </div>
              <h3 className="mt-4 font-semibold text-navy">{f.title}</h3>
              <p className="mt-1 text-sm text-subtle">{f.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
