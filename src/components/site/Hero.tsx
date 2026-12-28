import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Globe, ShoppingBag, Bot, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="hero-surface relative overflow-hidden pt-28 pb-24">
      <div aria-hidden className="hero-texture absolute inset-0 -z-10" />
      <div aria-hidden className="hero-contours absolute inset-y-0 right-0 -z-10 w-[62%]" />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center relative">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-navy glass-card"
          >
            <Sparkles size={14} className="text-cyan" />
            Digital Solutions studio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.04 }}
            className="mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold text-navy leading-[1.05]"
          >
            Providing{" "}
            <span className="text-gradient">Digital Solutions</span>{" "}
            <span className="text-navy">that scale.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.08 }}
            className="mt-6 text-lg text-subtle max-w-xl leading-relaxed"
          >
            Helping businesses grow through Custom Softwares, Modern Websites, E-Commerce stores, 
            AI Automation and Digital Marketing - Designed and Engineered by
            Flowgent Labs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3.5 text-sm font-medium hover:shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5"
            >
              Get Free Consultation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-white text-navy px-6 py-3.5 text-sm font-medium border border-navy/15 hover:border-navy transition-all hover:-translate-y-0.5"
            >
              View Our Completed Projects
            </Link>
          </motion.div>

          <div className="mt-10 flex items-center gap-6 text-xs text-subtle">
            <div className="flex -space-x-2">
              {[0,1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ background: `linear-gradient(135deg, hsl(${200+i*20} 80% 60%), hsl(${170+i*15} 80% 55%))` }} />
              ))}
            </div>
            <span>Trusted by 20+ founders & teams shipping globally.</span>
          </div>
        </div>

        {/* Right visual: pure SVG/vector composition */}
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  const cards = [
    { icon: Globe, label: "Web Development", tone: "from-[color-mix(in_oklch,var(--brand-cyan)_60%,white)] to-white" },
    { icon: ShoppingBag, label: "E-Commerce Store Setup", tone: "from-[color-mix(in_oklch,var(--brand-aqua)_60%,white)] to-white" },
    { icon: Bot, label: "AI Automation", tone: "from-[color-mix(in_oklch,var(--brand-lime)_60%,white)] to-white" },
    { icon: TrendingUp, label: "Digital Marketing", tone: "from-[color-mix(in_oklch,var(--brand-cyan)_50%,white)] to-white" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.58, delay: 0.08 }}
      className="relative aspect-square max-w-[560px] mx-auto w-full"
    >
      {/* Central orb / dashboard */}
      <div className="absolute inset-8 rounded-[36px] glass-card overflow-hidden shadow-[var(--shadow-elegant)]">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, color-mix(in oklch, var(--brand-cyan) 15%, white), white 60%)" }} />
        <div className="relative p-6 h-full flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            <span className="ml-auto text-[10px] font-medium text-subtle">flowgentlabs.app</span>
          </div>

          {/* Fake dashboard */}
          <div className="grid grid-cols-3 gap-3 flex-1">
            <div className="col-span-2 rounded-2xl bg-white/70 p-4 border border-navy/5">
              <div className="text-[10px] uppercase tracking-wider text-subtle">Growth</div>
              <div className="mt-1 text-2xl font-display font-semibold text-navy">+284%</div>
              {/* line chart */}
              <svg viewBox="0 0 200 60" className="mt-3 w-full h-16">
                <defs>
                  <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand-cyan)" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="var(--brand-cyan)" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="lgStroke" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="color-mix(in oklch, var(--brand-cyan) 80%, var(--navy))" />
                    <stop offset="100%" stopColor="var(--brand-cyan)" />
                  </linearGradient>
                  <filter id="lineDepth" x="-10%" y="-30%" width="120%" height="180%">
                    <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" floodColor="var(--navy)" floodOpacity="0.22" />
                  </filter>
                </defs>
                <path d="M0,45 C30,35 40,50 60,30 S110,10 140,20 180,5 200,10 L200,60 L0,60 Z" fill="url(#lg)" />
                <path
                  d="M0,45 C30,35 40,50 60,30 S110,10 140,20 180,5 200,10"
                  fill="none"
                  stroke="url(#lgStroke)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  filter="url(#lineDepth)"
                />
                <path
                  d="M0,45 C30,35 40,50 60,30 S110,10 140,20 180,5 200,10"
                  fill="none"
                  stroke="white"
                  strokeOpacity="0.5"
                  strokeWidth="0.7"
                  strokeLinecap="round"
                  transform="translate(0,-0.9)"
                />
              </svg>
            </div>
            <div className="rounded-2xl bg-navy p-4 text-white flex flex-col justify-between">
              <div className="text-[10px] uppercase tracking-wider text-white/60">MRR</div>
              <div>
                <div className="text-xl font-display font-semibold">$42.8k</div>
                <div className="text-[10px] text-cyan">▲ 18.2%</div>
              </div>
            </div>
            <div className="rounded-2xl bg-white/70 p-3 border border-navy/5 col-span-3">
              <div className="flex items-center justify-between text-[10px] text-subtle">
                <span>Automations</span><span>7 active</span>
              </div>
              <div className="mt-2 space-y-1.5">
                {[70, 45, 88].map((w,i) => (
                  <div key={i} className="h-2 rounded-full bg-navy/5 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${w}%`, background: "var(--gradient-brand)" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating vector cards */}
      {cards.map((c, i) => {
        const pos = [
          "top-0 left-0",
          "top-2 right-0",
          "bottom-6 left-0",
          "bottom-0 right-4",
        ][i];
        return (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.06, duration: 0.42 }}
            whileHover={{ y: -3 }}
            className={`absolute ${pos} glass-card rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg transition-shadow hover:shadow-[var(--shadow-elegant)]`}
          >
            <span className="w-9 h-9 rounded-xl grid place-items-center bg-navy text-white">
              <c.icon size={16} />
            </span>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-subtle">Service</div>
              <div className="text-sm font-medium text-navy">{c.label}</div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
