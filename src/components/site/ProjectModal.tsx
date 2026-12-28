import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionLink } from "./SectionLink";
import type { Project } from "./projects-data";

type View = "live" | "images";

const SWIPE_PX = 48;
const EMBED_TIMEOUT_MS = 12000;

export function ProjectModal({
  project,
  open,
  onClose,
}: {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-navy/75 backdrop-blur-sm duration-300 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[60] flex max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-elegant)] duration-300 focus:outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:w-[calc(100%-3rem)]"
        >
          {project && <ModalBody key={project.id} project={project} onClose={onClose} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ModalBody({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = project.images;
  const [view, setView] = useState<View>(project.href ? "live" : "images");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [embedState, setEmbedState] = useState<"loading" | "ready" | "failed">("loading");
  const touchStart = useRef<number | null>(null);

  const go = useCallback(
    (step: number) => {
      if (images.length < 2) return;
      setDirection(step);
      setIndex((value) => (value + step + images.length) % images.length);
    },
    [images.length],
  );

  // If the live site never finishes loading inside the frame, fall back to this project's own screenshots.
  useEffect(() => {
    if (view !== "live" || embedState !== "loading") return;
    const timer = window.setTimeout(() => {
      setEmbedState("failed");
      if (images.length > 0) setView("images");
    }, EMBED_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [view, embedState, images.length]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (view !== "images") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    const end = event.changedTouches[0]?.clientX;
    touchStart.current = null;
    if (start == null || end == null) return;
    if (end - start > SWIPE_PX) go(-1);
    else if (start - end > SWIPE_PX) go(1);
  };

  const image = images[index];
  const showTabs = Boolean(project.href) && images.length > 0;

  return (
    <div onKeyDown={onKeyDown} className="flex min-h-0 flex-1 flex-col">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-b border-border px-5 py-4 sm:px-7 sm:py-5">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan">{project.category}</p>
          <Dialog.Title className="mt-1 font-display text-xl font-semibold text-navy sm:text-2xl">
            {project.title}
          </Dialog.Title>
        </div>
        <Dialog.Close
          aria-label="Close project details"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-navy transition-colors hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan"
        >
          <X size={18} />
        </Dialog.Close>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
        {showTabs && (
          <div role="tablist" aria-label="Preview type" className="mb-4 inline-flex rounded-full bg-secondary p-1">
            {(["live", "images"] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={view === option}
                onClick={() => setView(option)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${view === option ? "bg-navy text-white" : "text-navy/70 hover:text-navy"}`}
              >
                {option === "live" ? "Live preview" : "Screenshots"}
              </button>
            ))}
          </div>
        )}

        {view === "live" && project.href ? (
          <div className="relative h-[66dvh] min-h-[360px] overflow-hidden rounded-2xl border border-border bg-secondary">
            {embedState !== "ready" && (
              <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-subtle">
                {embedState === "loading"
                  ? "Loading live website..."
                  : "The live preview could not be shown here. Use Visit Live Website below."}
              </div>
            )}
            {embedState !== "failed" && (
              <iframe
                src={project.href}
                title={`${project.title} live website`}
                onLoad={() => setEmbedState("ready")}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full bg-white transition-opacity duration-500 ${embedState === "ready" ? "opacity-100" : "opacity-0"}`}
              />
            )}
          </div>
        ) : image ? (
          <div>
            <div
              className="relative aspect-video overflow-hidden rounded-2xl bg-navy"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({ opacity: 0, x: dir * 40, scale: 0.985 }),
                    center: { opacity: 1, x: 0, scale: 1 },
                    exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  draggable={false}
                  className="absolute inset-0 h-full w-full select-none object-contain"
                />
              </AnimatePresence>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 grid size-8 sm:left-3 sm:size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 grid size-8 sm:right-3 sm:size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
              <div
                aria-live="polite"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
              >
                {image.label} - {index + 1} / {images.length}
              </div>
            </div>

            {images.length > 1 && (
              <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Image gallery">
                {images.map((item, thumb) => (
                  <li key={item.src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setDirection(thumb >= index ? 1 : -1);
                        setIndex(thumb);
                      }}
                      aria-label={`Show ${item.label} image`}
                      aria-current={thumb === index}
                      className={`block w-24 overflow-hidden rounded-lg border-2 transition sm:w-28 ${thumb === index ? "border-cyan" : "border-transparent opacity-60 hover:opacity-100"}`}
                    >
                      <img src={item.src} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}

        <div className="mt-6 grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="min-w-0">
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-navy/60">Project overview</h3>
            <p className="mt-2 text-base leading-relaxed text-subtle">{project.overview}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-elegant)] transition-[background-color,box-shadow] hover:bg-navy-soft hover:shadow-[var(--shadow-glow)]"
              >
                Visit Live Website <ArrowUpRight size={16} />
              </a>
            )}
            <SectionLink
              section="contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-cyan hover:bg-accent"
            >
              Discuss a similar project
            </SectionLink>
          </div>
        </div>
      </div>
    </div>
  );
}
