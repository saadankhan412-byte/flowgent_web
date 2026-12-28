import { BarChart3, Check, LayoutTemplate, Package, ShoppingBag, Workflow } from "lucide-react";

export type ServiceVisualKind = "software" | "website" | "marketing" | "commerce" | "automation";

export function ServiceVisual({ kind, compact = false }: { kind: ServiceVisualKind; compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`service-visual relative overflow-hidden border border-navy/8 bg-secondary shadow-[inset_0_1px_0_hsl(0_0%_100%/0.7),inset_0_-14px_28px_-20px_var(--navy)] ${compact ? "h-28 rounded-xl" : "aspect-[4/3] rounded-2xl"}`}
    >
      <div className="absolute inset-0 service-grid opacity-60" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_0%,hsl(0_0%_100%/0.85),transparent_60%)]"
      />
      {kind === "software" && <SoftwareVisual />}
      {kind === "website" && <WebsiteVisual />}
      {kind === "marketing" && <MarketingVisual />}
      {kind === "commerce" && <CommerceVisual />}
      {kind === "automation" && <AutomationVisual />}
    </div>
  );
}

function WindowBar({ label }: { label: string }) {
  return (
    <div className="flex h-8 items-center gap-1.5 border-b border-navy/8 px-3">
      <span className="size-1.5 rounded-full bg-cyan" />
      <span className="size-1.5 rounded-full bg-mint" />
      <span className="size-1.5 rounded-full bg-navy/15" />
      <span className="ml-auto text-[8px] font-medium uppercase tracking-[0.12em] text-subtle">{label}</span>
    </div>
  );
}

function SoftwareVisual() {
  return (
    <div className="absolute inset-x-4 top-4 bottom-[-18px] rounded-xl border border-navy/10 bg-gradient-to-b from-white to-secondary/60 shadow-[0_1px_0_hsl(0_0%_100%)_inset,0_10px_20px_-14px_var(--navy),0_2px_6px_-4px_var(--navy)] transition-transform duration-500 group-hover:-translate-y-1">
      <WindowBar label="dashboard" />
      <div className="grid h-[calc(100%-2rem)] grid-cols-[auto_1fr] gap-2 p-3">
        <div className="flex w-8 flex-col gap-1.5 rounded-md bg-navy p-1.5">
          <span className="h-1.5 rounded-full bg-cyan" />
          <span className="h-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 rounded-full bg-white/25" />
        </div>
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-1.5">
            {["bg-cyan/20", "bg-mint/25", "bg-navy/8"].map((tone) => (
              <div key={tone} className={`h-5 rounded-md ${tone}`} />
            ))}
          </div>
          <div className="h-1.5 w-full rounded-full bg-navy/10" />
          <div className="h-1.5 w-3/4 rounded-full bg-navy/10" />
        </div>
      </div>
    </div>
  );
}

function WebsiteVisual() {
  return (
    <div className="absolute inset-x-4 top-4 bottom-[-18px] rounded-xl border border-navy/10 bg-gradient-to-b from-white to-secondary/60 shadow-[0_1px_0_hsl(0_0%_100%)_inset,0_10px_20px_-14px_var(--navy),0_2px_6px_-4px_var(--navy)] transition-transform duration-500 group-hover:-translate-y-1">
      <WindowBar label="responsive" />
      <div className="grid h-[calc(100%-2rem)] grid-cols-[1.35fr_0.65fr] gap-2 p-3">
        <div className="space-y-2">
          <div className="h-2 w-2/3 rounded-full bg-navy/70" />
          <div className="h-1.5 w-full rounded-full bg-navy/10" />
          <div className="h-1.5 w-4/5 rounded-full bg-navy/10" />
          <div className="mt-3 h-5 w-14 rounded-md bg-gradient-to-b from-navy-soft to-navy shadow-[0_2px_5px_-2px_var(--navy)]" />
        </div>
        <div className="grid place-items-center rounded-lg bg-cyan/15 text-navy">
          <LayoutTemplate size={25} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}

function MarketingVisual() {
  return (
    <div className="absolute inset-4 flex items-end gap-2 rounded-xl border border-navy/10 bg-gradient-to-b from-white to-secondary/60 p-4 shadow-[0_1px_0_hsl(0_0%_100%)_inset,0_10px_20px_-14px_var(--navy),0_2px_6px_-4px_var(--navy)]">
      <div className="absolute left-4 top-4 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.12em] text-subtle">
        <BarChart3 size={14} className="text-cyan" /> Reach signals
      </div>
      {[38, 58, 46, 76, 88].map((height, index) => (
        <div key={height} className="flex h-16 flex-1 items-end rounded-md bg-navy/5">
          <div
            className={`w-full rounded-md transition-[height] duration-500 shadow-[0_1px_2px_hsl(0_0%_100%/0.6)_inset,0_2px_4px_-2px_var(--navy)] ${index === 4 ? "bg-gradient-to-t from-cyan to-cyan/70" : "bg-gradient-to-t from-navy/30 to-navy/15"}`}
            style={{ height: `${height}%` }}
          />
        </div>
      ))}
      <div className="absolute right-4 top-4 flex -space-x-1.5">
        {["bg-navy", "bg-mint", "bg-cyan"].map((tone) => <span key={tone} className={`size-5 rounded-full border-2 border-card ${tone}`} />)}
      </div>
    </div>
  );
}

function CommerceVisual() {
  return (
    <div className="absolute inset-4 rounded-xl border border-navy/10 bg-gradient-to-b from-white to-secondary/60 p-3 shadow-[0_1px_0_hsl(0_0%_100%)_inset,0_10px_20px_-14px_var(--navy),0_2px_6px_-4px_var(--navy)]">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-subtle">Catalog</span>
        <ShoppingBag size={15} className="text-navy" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["bg-cyan/20", "bg-mint/25", "bg-navy/8"].map((tone, index) => (
          <div key={tone} className="rounded-lg border border-navy/8 bg-gradient-to-b from-white to-secondary/60 p-1.5 shadow-[0_4px_10px_-8px_var(--navy)] transition-transform duration-500 group-hover:-translate-y-0.5" style={{ transitionDelay: `${index * 40}ms` }}>
            <div className={`grid aspect-square place-items-center rounded-md ${tone}`}><Package size={15} className="text-navy/70" /></div>
            <div className="mt-1.5 h-1 w-4/5 rounded-full bg-navy/15" />
            <div className="mt-1 h-1 w-1/2 rounded-full bg-cyan" />
          </div>
        ))}
      </div>
    </div>
  );
}

function AutomationVisual() {
  return (
    <div className="absolute inset-4 rounded-xl border border-navy/10 bg-gradient-to-b from-white to-secondary/60 p-4 shadow-[0_1px_0_hsl(0_0%_100%)_inset,0_10px_20px_-14px_var(--navy),0_2px_6px_-4px_var(--navy)]">
      <div className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.12em] text-subtle">
        <Workflow size={14} className="text-cyan" /> Active workflow
      </div>
      <div className="relative mt-4 flex items-center justify-between">
        <div className="absolute left-5 right-5 top-1/2 h-px bg-navy/15" />
        {["Input", "Route", "Done"].map((label, index) => (
          <div key={label} className="relative z-10 flex flex-col items-center gap-1.5">
            <span className={`grid size-9 place-items-center rounded-lg border ${index === 1 ? "border-cyan bg-cyan/15" : "border-navy/10 bg-gradient-to-b from-white to-secondary/70 shadow-[0_3px_8px_-6px_var(--navy)]"}`}>
              {index === 2 ? <Check size={15} className="text-navy" /> : <span className={`size-2 rounded-full ${index === 0 ? "bg-mint" : "bg-cyan"}`} />}
            </span>
            <span className="text-[8px] font-medium text-subtle">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}