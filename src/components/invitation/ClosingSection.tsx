"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { LotusMandala, PalaceSilhouette } from "@/components/ui/RoyalOrnaments";
import { formatWeddingDate } from "@/lib/date-utils";
import type { WeddingConfig } from "@/types/wedding";

interface ClosingSectionProps {
  config: WeddingConfig;
}

export function ClosingSection({ config }: ClosingSectionProps) {
  const formattedDate =
    config.wedding.displayDate || formatWeddingDate(config.wedding.date);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden pt-20 pb-16 px-4 sm:px-6 royal-maroon-surface text-[var(--royal-bg)]">
      {/* Royal Palace Illustration */}
      <div className="pointer-events-none mx-auto max-w-4xl text-[var(--royal-secondary)]/30">
        <PalaceSilhouette className="w-full h-auto" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-2xl text-center -mt-6 sm:-mt-10"
      >
        <div className="mx-auto mb-5 flex justify-center text-[var(--royal-secondary)]">
          <LotusMandala className="h-16 w-16" />
        </div>

        <p className="font-royal-crest text-xs tracking-[0.32em] uppercase text-[var(--royal-secondary)]">
          With Love &amp; Blessings
        </p>

        <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-medium text-[#FDF8F0] leading-tight">
          We Can&apos;t Wait to Celebrate With You
        </h2>

        <OrnamentalDivider tone="ivory" />

        <p className="mt-4 font-heading text-3xl sm:text-4xl gold-foil-text font-semibold">
          {config.couple.groom} &amp; {config.couple.bride}
        </p>

        <p className="mt-2 font-royal-crest text-xs tracking-[0.24em] uppercase text-[var(--royal-bg)]/80">
          {formattedDate} · {config.venue.city || config.venue.name}
        </p>

        {config.couple.hashtag && (
          <p className="mt-2 text-xs tracking-[0.22em] uppercase text-[var(--royal-secondary)]/75">
            {config.couple.hashtag}
          </p>
        )}

        <div className="mt-10">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of invitation"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--royal-secondary)]/55 bg-black/20 px-5 py-2.5 font-royal-crest text-[10px] tracking-[0.24em] uppercase text-[var(--royal-bg)] transition-colors hover:border-[var(--royal-secondary)] hover:bg-[var(--royal-secondary)] hover:text-[#2A0A14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-secondary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Top
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
