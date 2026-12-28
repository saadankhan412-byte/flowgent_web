import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { SectionLink } from "@/components/site/SectionLink";

const links = [
  { section: "home", label: "Home", to: null },
  { section: "services", label: "Services", to: null },
  { section: null, label: "Projects", to: "/projects" as const },
  { section: null, label: "Gallery", to: "/gallery" as const },
  { section: "process", label: "Process", to: null },
  { section: "about", label: "About", to: null },
  { section: "contact", label: "Contact", to: null },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/85 backdrop-blur-xl border-b border-white/10"
          : "bg-navy"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <SectionLink section="home" className="flex items-center gap-2.5 group">
          <img
            src="/brand/flowgent-mark.png"
            alt="Flowgent Labs"
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover ring-1 ring-white/10 group-hover:ring-cyan/40 transition-all"
          />
          <span className="text-white font-display font-semibold tracking-tight text-[15px]">
            Flowgent Labs
          </span>
        </SectionLink>

        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.label}>
              {l.to ? (
                <Link
                  to={l.to}
                  className="text-sm text-white/75 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-cyan after:transition-all hover:after:w-full"
                >
                  {l.label}
                </Link>
              ) : (
                <SectionLink
                  section={l.section ?? "home"}
                  className="text-sm text-white/75 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-cyan after:transition-all hover:after:w-full"
                >
                  {l.label}
                </SectionLink>
              )}
            </li>
          ))}
        </ul>

        <SectionLink
          section="contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-navy bg-white hover:bg-cyan hover:text-navy transition-all shadow-[0_0_0_1px_rgba(255,255,255,0.1)] hover:shadow-[var(--shadow-glow)]"
        >
          Let's Talk
        </SectionLink>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-navy/95 backdrop-blur-xl"
          >
            <ul className="px-6 py-4 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} onClick={() => setOpen(false)} className="block py-1 text-white/80">
                      {l.label}
                    </Link>
                  ) : (
                    <SectionLink
                      onClick={() => setOpen(false)}
                      section={l.section ?? "home"}
                      className="block text-white/80 py-1"
                    >
                      {l.label}
                    </SectionLink>
                  )}
                </li>
              ))}
              <li>
                <SectionLink
                  onClick={() => setOpen(false)}
                  section="contact"
                  className="inline-flex mt-2 rounded-full px-5 py-2 text-sm font-medium text-navy bg-white"
                >
                  Let's Talk
                </SectionLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
