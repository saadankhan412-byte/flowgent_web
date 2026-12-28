import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Globe, Images, Pause, Play } from "lucide-react";
import type { Project } from "./projects-data";

const ROTATE_MS = 2800;

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [current, setCurrent] = useState(0);

  const count = project.images.length;
  const canRotate = count > 1 && !reduceMotion;
  const rotating = canRotate && inView && !paused;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setCurrent((value) => (value + 1) % count), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [rotating, count]);

  const image = project.images[current] ?? project.images[0];

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-3xl border border-border bg-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-cyan/40 hover:shadow-[var(--shadow-elegant)]"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-white">
        <div className="relative aspect-video overflow-hidden bg-navy">
          {image ? (
            <AnimatePresence initial={false}>
              <motion.img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={1920}
                height={1080}
                loading="lazy"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </AnimatePresence>
          ) : (
            <div className="absolute inset-0 grid place-items-center px-6 text-center">
              <div>
                <Globe size={26} strokeWidth={1.5} className="mx-auto text-cyan" />
                <p className="mt-3 text-sm font-medium text-white/80">Live website preview inside</p>
              </div>
            </div>
          )}
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-navy/55 via-navy/0 to-navy/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span
            aria-hidden
            className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-navy opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            View project <ArrowUpRight size={13} />
          </span>
          {count > 1 && (
            <div aria-hidden className="absolute bottom-4 right-4 flex gap-1">
              {project.images.map((item, dot) => (
                <span
                  key={item.src}
                  className={`h-1 rounded-full transition-all duration-500 ${dot === current ? "w-4 bg-white" : "w-1 bg-white/45"}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="text-xs uppercase tracking-[0.15em] text-subtle">{project.category}</div>
          <h3 className="mt-2 text-xl font-semibold text-navy transition-colors duration-300 group-hover:text-navy-soft">
            {project.title}
          </h3>
          <span aria-hidden className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-navy">
            {project.href ? <Globe size={14} /> : <Images size={14} />}
            {project.href ? "Live preview" : `${count} images`}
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
        {canRotate && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? `Play ${project.title} image rotation` : `Pause ${project.title} image rotation`}
            className="absolute right-3 top-3 z-20 grid size-8 place-items-center rounded-full bg-navy/70 text-white backdrop-blur-sm transition-colors hover:bg-navy focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan"
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        )}
      </div>
    </motion.article>
  );
}
