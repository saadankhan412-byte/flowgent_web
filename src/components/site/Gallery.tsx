import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import digitalSide from "@/assets/gallery/flowgent-digital-side.jpeg";
import time from "@/assets/gallery/flowgent-time.png";
import clearMessage from "@/assets/gallery/flowgent-clear-message.png";
import website from "@/assets/gallery/flowgent-website.png";
import remember from "@/assets/gallery/flowgent-remember.png";
import audience from "@/assets/gallery/flowgent-audience.png";

const galleryImages = [
  { src: digitalSide, alt: "Your business has a digital side" },
  { src: time, alt: "Time doesn't wait" },
  { src: clearMessage, alt: "Be clear, not loud" },
  { src: website, alt: "Flowgent Labs website development post" },
  { src: remember, alt: "Be the one they remember" },
  { src: audience, alt: "Hit the right audience" },
];

export function Gallery({ fullPage = false }: { fullPage?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const visibleImages = fullPage ? galleryImages : galleryImages.slice(0, 3);

  const close = () => setSelectedIndex(null);
  const showPrevious = () =>
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + visibleImages.length) % visibleImages.length,
    );
  const showNext = () =>
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % visibleImages.length,
    );

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  const selectedImage = selectedIndex === null ? null : visibleImages[selectedIndex];

  return (
    <section
      id="gallery"
      className={fullPage ? "bg-background pb-24 pt-32 sm:pb-28 sm:pt-36" : "bg-background py-20 sm:py-24"}
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan">Gallery</p>
          {fullPage ? (
            <h1 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">
              Ideas shaped for the digital world.
            </h1>
          ) : (
            <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">
              Ideas shaped for the digital world.
            </h2>
          )}
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {visibleImages.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open image ${index + 1} of ${visibleImages.length}: ${image.alt}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
              />
              <span className="absolute inset-0 bg-navy/0 transition-colors group-hover:bg-navy/10" aria-hidden />
            </motion.button>
          ))}
        </div>

        {!fullPage && (
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" className="rounded-full bg-navy text-primary-foreground hover:bg-navy/90">
              <Link to="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 p-3 sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 z-10 h-11 w-11 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <X className="size-6" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={showPrevious}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-10 h-12 w-12 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:left-6"
          >
            <ChevronLeft className="size-8" />
          </Button>

          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-h-[90vh] max-w-[calc(100vw-5.5rem)] object-contain sm:max-w-[calc(100vw-10rem)]"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-10 h-12 w-12 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground sm:right-6"
          >
            <ChevronRight className="size-8" />
          </Button>

          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-primary-foreground/70 sm:bottom-5">
            {(selectedIndex ?? 0) + 1} / {visibleImages.length}
          </p>
        </div>
      )}
    </section>
  );
}