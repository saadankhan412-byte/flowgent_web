import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Instagram, Facebook, Send, Mail, MapPin } from "lucide-react";
import { SectionHeader } from "./Services";

const WHATSAPP_NUMBER = "923356487175";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email) {
      setError("Please fill in your name and email before sending.");
      return;
    }
    setError("");

    const lines = ["Hello Flowgent Labs,", "", "I would like to discuss a project.", ""];
    lines.push(`Name: ${name}`);
    lines.push(`Email: ${email}`);
    if (service) lines.push(`Service: ${service}`);
    if (message) lines.push("", "Message:", message);
    lines.push("", "Thank you.");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Let's build something amazing together."
            desc="Tell us about your project. We reply within one business day with next steps and availability."
          />

          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"
               className="group rounded-2xl p-5 border border-navy/10 hover:border-navy transition-all hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl bg-navy text-white grid place-items-center group-hover:bg-cyan group-hover:text-navy transition-colors">
                <MessageCircle size={18} />
              </div>
              <div className="mt-4 text-xs uppercase tracking-wider text-subtle">WhatsApp</div>
              <div className="mt-0.5 font-medium text-navy">+92 335 6487175</div>
            </a>
            <a href="https://instagram.com/flowgentlabs" target="_blank" rel="noreferrer"
               className="group rounded-2xl p-5 border border-navy/10 hover:border-navy transition-all hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl bg-navy text-white grid place-items-center group-hover:bg-cyan group-hover:text-navy transition-colors">
                <Instagram size={18} />
              </div>
              <div className="mt-4 text-xs uppercase tracking-wider text-subtle">Instagram</div>
              <div className="mt-0.5 font-medium text-navy">@flowgentlabs</div>
            </a>
            <a href="https://facebook.com/flowgentlabs" target="_blank" rel="noreferrer"
               className="group rounded-2xl p-5 border border-navy/10 hover:border-navy transition-all hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-xl bg-navy text-white grid place-items-center group-hover:bg-cyan group-hover:text-navy transition-colors">
                <Facebook size={18} />
              </div>
              <div className="mt-4 text-xs uppercase tracking-wider text-subtle">Facebook</div>
              <div className="mt-0.5 font-medium text-navy">Flowgent Labs</div>
            </a>
            <div className="rounded-2xl p-5 border border-navy/10">
              <div className="w-10 h-10 rounded-xl bg-navy text-white grid place-items-center">
                <MapPin size={18} />
              </div>
              <div className="mt-4 text-xs uppercase tracking-wider text-subtle">Working globally</div>
              <div className="mt-0.5 font-medium text-navy">Remote-first studio</div>
            </div>
          </div>
        </div>

        <motion.form
          ref={formRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="glass-card rounded-3xl p-8 relative"
        >
          <div className="grid gap-4">
            <Field label="Your name" name="name" placeholder="Jane Doe" required />
            <Field label="Email" name="email" type="email" placeholder="jane@company.com" icon={<Mail size={14} />} required />
            <div>
              <label htmlFor="contact-service" className="text-xs font-medium text-navy/70">Service</label>
              <select id="contact-service" name="service" className="mt-1.5 w-full rounded-xl border border-navy/10 bg-white/70 px-4 py-3 text-sm text-navy focus:outline-none focus:border-navy transition-colors">
                <option>Website Development</option>
                <option>Digital Marketing</option>
                <option>E-Commerce Store Setup</option>
                <option>AI Automation & Services</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-message" className="text-xs font-medium text-navy/70">Message</label>
              <textarea id="contact-message" name="message" rows={4} placeholder="Tell us about your project…"
                className="mt-1.5 w-full rounded-xl border border-navy/10 bg-white/70 px-4 py-3 text-sm text-navy focus:outline-none focus:border-navy transition-colors resize-none" />
            </div>
            {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              className="mt-2 group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white shadow-[var(--shadow-elegant)] hover:shadow-[var(--shadow-glow)] transition-all"
              style={{ background: "linear-gradient(135deg, var(--navy), color-mix(in oklch, var(--brand-cyan) 40%, var(--navy)))" }}
            >
              Send Message <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-navy/70">{label}</span>
      <span className="mt-1.5 flex items-center gap-2 rounded-xl border border-navy/10 bg-white/70 px-4 py-3 focus-within:border-navy transition-colors">
        {icon && <span className="text-subtle">{icon}</span>}
        <input {...props} className="w-full bg-transparent text-sm text-navy placeholder:text-subtle focus:outline-none" />
      </span>
    </label>
  );
}
