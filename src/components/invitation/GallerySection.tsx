"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SafeWeddingImage } from "@/components/ui/SafeWeddingImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { WeddingConfig } from "@/types/wedding";

interface GallerySectionProps {
  config: WeddingConfig;
}

export function GallerySection({ config }: GallerySectionProps) {
  const images = config.media.gallery?.filter(Boolean) ?? [];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || images.length === 0) return null;
      return (prev - 1 + images.length) % images.length;
    });
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || images.length === 0) return null;
      return (prev + 1) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  if (images.length === 0) return null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-4 sm:px-6 royal-paper-texture"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Royal Portrait Album"
          title="Captured Moments"
          subtitle="A curated anthology of portraits, heirloom details, and timeless warmth."
        />

        {/* Editorial Responsive Masonry-Inspired Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {images.map((src, idx) => {
            const isTallFeature = idx === 0 || idx === 3;
            return (
              <motion.button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-label={`Open wedding portrait ${idx + 1} of ${images.length}`}
                className={`group relative overflow-hidden border border-[var(--royal-secondary)]/45 bg-[#EFE4D3] p-2 text-left shadow-[0_14px_38px_rgba(51,37,31,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-primary)] ${
                  isTallFeature ? "sm:row-span-1 lg:aspect-[4/4.6]" : "lg:aspect-[4/3.6]"
                } aspect-[4/4.2]`}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <SafeWeddingImage
                    src={src}
                    alt={`${config.couple.groom} and ${config.couple.bride} wedding gallery ${idx + 1}`}
                    fallbackLabel={`${config.couple.groom} & ${config.couple.bride}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1B090F]/0 transition-colors duration-300 group-hover:bg-[#1B090F]/25" />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--royal-secondary)]/70 bg-[#1B090F]/75 text-[var(--royal-secondary)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Luxury Lightbox with Touch Swipe & Keyboard Controls */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Wedding photo lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14070B]/95 p-4 sm:p-8 backdrop-blur-sm"
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (diff > 50) showPrev();
              if (diff < -50) showNext();
              touchStartX.current = null;
            }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--royal-secondary)]/50 bg-black/40 text-[var(--royal-bg)] transition-colors hover:border-[var(--royal-secondary)] hover:text-[var(--royal-secondary)]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-5 sm:top-7 sm:left-8 font-royal-crest text-xs tracking-[0.25em] text-[var(--royal-secondary)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </div>

            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--royal-secondary)]/45 bg-black/45 text-[var(--royal-bg)] transition-colors hover:border-[var(--royal-secondary)] hover:text-[var(--royal-secondary)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Active Image */}
            <motion.div
              key={images[activeIndex]}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[72vh] w-full max-w-4xl border border-[var(--royal-secondary)]/40 bg-black/40 p-2"
            >
              <div className="relative h-full w-full">
                <SafeWeddingImage
                  src={images[activeIndex]}
                  alt={`${config.couple.groom} and ${config.couple.bride} portrait ${activeIndex + 1}`}
                  fallbackLabel={`${config.couple.groom} & ${config.couple.bride}`}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>
            </motion.div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--royal-secondary)]/45 bg-black/45 text-[var(--royal-bg)] transition-colors hover:border-[var(--royal-secondary)] hover:text-[var(--royal-secondary)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
