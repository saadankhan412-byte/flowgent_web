import mycLogo from "@/assets/myc-logo.png";
import meecLogo from "@/assets/meec-logo.png";
import perfectLogo from "@/assets/perfect-electrical-logo.png";
import irfanLogo from "@/assets/clients/irfan-enterprise.png";
import elegantLogo from "@/assets/clients/elegant-motors.png";
import gemifyLogo from "@/assets/clients/gemify.jpeg";

type Logo = { src?: string; alt: string };

const logos: Logo[] = [
  { src: mycLogo, alt: "MYC Investments" },
  { src: meecLogo, alt: "Masha Allah Engineering Enterprises" },
  { src: irfanLogo, alt: "Irfan Enterprise" },
  { src: perfectLogo, alt: "Perfect Electrical Solutions" },
  { src: elegantLogo, alt: "Elegant Motors" },
  { src: gemifyLogo, alt: "Gemify Sdn Bhd" },
];

export function TrustedBy() {
  const doubled = [...logos, ...logos];
  return (
    <section className="py-14 border-y border-navy/5 bg-white/60">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-subtle">
          Clients we have worked with
        </p>
        <div className="logo-marquee mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex w-max items-center gap-4 sm:gap-5">
            {doubled.map((logo, i) => (
              <div key={`${logo.alt}-${i}`} className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-border bg-card px-4 py-3 sm:h-24 sm:w-48 sm:px-5">
                {logo.src ? (
                  <img
                    src={logo.src}
                    alt={i < logos.length ? logo.alt : ""}
                    aria-hidden={i >= logos.length}
                    width={180}
                    height={76}
                    loading={i < logos.length ? "eager" : "lazy"}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span
                    aria-hidden={i >= logos.length}
                    className="text-center text-sm font-semibold leading-tight text-navy/70"
                  >
                    {logo.alt}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
