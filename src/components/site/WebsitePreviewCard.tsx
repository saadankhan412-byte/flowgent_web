import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Globe, Pause, Play } from "lucide-react";
import type { Project } from "./projects-data";

/** Width the live site is rendered at before it is scaled down to the card. */
const SITE_WIDTH = 1280;
/** Scroll speed of the tour, in card pixels per second. */
const TOUR_SPEED = 60;
const EMBED_TIMEOUT_MS = 15000;

type EmbedState = "idle" | "loading" | "ready" | "failed";

export function WebsitePreviewCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  // Load the live site shortly before the card scrolls into view, and only run the tour while it is visible.
  const near = useInView(cardRef, { margin: "300px 0px", once: true });
  const visible = useInView(cardRef, { margin: "-5% 0px" });
  const [cover, setCover] = useState<{ width: number; height: number } | null>(null);
  const [embed, setEmbed] = useState<EmbedState>("idle");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = coverRef.current;
    if (!element) return;
    const measure = () => setCover({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (near && embed === "idle") setEmbed("loading");
  }, [near, embed]);

  // A site that never finishes loading in the frame falls back to this project's own screenshot.
  useEffect(() => {
    if (embed !== "loading") return;
    const timer = window.setTimeout(() => setEmbed("failed"), EMBED_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [embed]);

  const siteHeight = project.previewHeight ?? 0;
  const scale = cover ? cover.width / SITE_WIDTH : 0;
  // Distance the full-height site has to travel, in unscaled site pixels.
  const travel = cover && scale > 0 ? Math.max(0, siteHeight - cover.height / scale) : 0;
  // The site moves for about 72% of each loop (down in four stages, back up in two) and rests for the remainder.
  const duration = Math.max(24, Math.round((travel * scale * 2) / TOUR_SPEED / 0.72));
  const showFrame = Boolean(project.href) && siteHeight > 0 && scale > 0 && embed !== "idle" && embed !== "failed";
  const fallback = project.images[0];
  const host = project.href ? new URL(project.href).host : "";
  const running = embed === "ready" && visible && !paused;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-3xl border border-border bg-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-cyan/40 hover:shadow-[var(--shadow-elegant)]"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card">
        <div className="bg-navy p-2.5 pb-0 sm:p-3 sm:pb-0">
          <div className="flex h-8 items-center gap-1.5 rounded-t-xl bg-navy-soft px-3">
            <span className="size-2 rounded-full bg-cyan" />
            <span className="size-2 rounded-full bg-aqua" />
            <span className="size-2 rounded-full bg-primary-foreground/25" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-navy/60 px-3 py-0.5 text-[11px] text-primary-foreground/70">
              {host}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-primary-foreground/70">
              <span className={`size-1.5 rounded-full ${embed === "ready" ? "bg-aqua" : "bg-primary-foreground/30"}`} />
              Live
            </span>
          </div>
          <div ref={coverRef} className="relative aspect-[4/3] overflow-hidden bg-secondary">
            {showFrame && (
              <div
                aria-hidden
                className="absolute left-0 top-0 origin-top-left"
                style={{ width: SITE_WIDTH, transform: `scale(${scale})` }}
              >
                <div
                  className="site-tour"
                  style={
                    {
                      "--tour-distance": `${travel}px`,
                      animationDuration: `${duration}s`,
                      animationPlayState: running ? "running" : "paused",
                    } as CSSProperties
                  }
                >
                  <iframe
                    src={project.href}
                    title={`${project.title} live website preview`}
                    tabIndex={-1}
                    scrolling="no"
                    referrerPolicy="no-referrer"
                    onLoad={() => setEmbed("ready")}
                    className={`pointer-events-none block border-0 bg-card transition-opacity duration-700 ${embed === "ready" ? "opacity-100" : "opacity-0"}`}
                    style={{ width: SITE_WIDTH, height: siteHeight }}
                  />
                </div>
              </div>
            )}
            {embed !== "ready" && embed !== "failed" && (
              <div className="absolute inset-0 grid place-items-center px-6 text-center">
                <div className="text-subtle">
                  <Globe size={22} strokeWidth={1.5} className="mx-auto animate-pulse text-navy/50" />
                  <p className="mt-2 text-xs font-medium">Loading live website...</p>
                </div>
              </div>
            )}
            {embed === "failed" &&
              (fallback ? (
                <img
                  src={fallback.src}
                  alt={fallback.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center px-6 text-center text-xs font-medium text-subtle">
                  Live preview unavailable here. Open the project to visit the website.
                </div>
              ))}
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-navy/50 via-navy/0 to-navy/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span
              aria-hidden
              className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-xs font-medium text-navy opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            >
              View project <ArrowUpRight size={13} />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="text-xs uppercase tracking-[0.15em] text-subtle">{project.category}</div>
          <h3 className="mt-2 text-xl font-semibold text-navy transition-colors duration-300 group-hover:text-navy-soft">
            {project.title}
          </h3>
          <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-medium text-navy">
            <Globe size={14} />
            Live preview
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`View ${project.title} project details`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
        />
        {embed === "ready" && travel > 0 && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? `Play ${project.title} preview scrolling` : `Pause ${project.title} preview scrolling`}
            className="site-tour-toggle absolute right-5 top-14 z-20 grid size-8 place-items-center rounded-full bg-navy/75 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-navy focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan"
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </motion.article>
  );
}
