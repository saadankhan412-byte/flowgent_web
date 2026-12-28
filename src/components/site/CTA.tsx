import { MessageCircle, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[32px] bg-navy text-white px-8 md:px-16 py-16 md:py-20 shadow-[var(--shadow-elegant)]">
          <div aria-hidden className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-30 animate-blob" style={{ background: "var(--brand-cyan)" }} />
          <div aria-hidden className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-25 animate-blob" style={{ background: "var(--brand-aqua)", animationDelay: "-5s" }} />

          <div className="relative max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-display font-semibold leading-[1.05]">
              Ready to build your{" "}
              <span className="text-gradient">digital presence?</span>
            </h2>
            <p className="mt-5 text-white/70 text-lg max-w-xl">
              Book a free consultation. We'll map out the fastest path from where you are to what you want to launch next.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-white text-navy px-6 py-3.5 text-sm font-medium hover:-translate-y-0.5 transition-all">
                Get Free Consultation
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="https://wa.me/923356487175" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition-all">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
