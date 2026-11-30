"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SafeWeddingImage } from "@/components/ui/SafeWeddingImage";
import { GoldParticles } from "@/components/ui/GoldParticles";
import { FloralCorner, LotusMandala } from "@/components/ui/RoyalOrnaments";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { formatWeddingDate } from "@/lib/date-utils";
import type { WeddingConfig } from "@/types/wedding";

interface HeroSectionProps {
  config: WeddingConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const formattedDate =
    config.wedding.displayDate || formatWeddingDate(config.wedding.date);
  const heroImage = config.media.heroImage || "/images/couple-illustration.jpg";

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full items-end justify-center overflow-hidden bg-[#1D0B10] text-[var(--royal-bg)]"
    >
      {/* Parallax Background Media */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-8 -bottom-8 will-change-transform"
      >
        {config.media.backgroundVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={heroImage}
            className="h-full w-full object-cover object-center opacity-75"
          >
            <source src={config.media.backgroundVideo} type="video/mp4" />
          </video>
        ) : (
          <SafeWeddingImage
            src={heroImage}
            alt={`${config.couple.groom} and ${config.couple.bride} portrait`}
            fallbackLabel={`${config.couple.groom} & ${config.couple.bride}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_28%] scale-[1.08]"
          />
        )}

        {/* Cinematic Warm Espresso & Royal Maroon Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(28,10,16,0.45) 0%, rgba(28,10,16,0.14) 38%, rgba(24,8,13,0.78) 68%, rgba(20,6,11,0.96) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 25%, rgba(22,8,12,0.58) 100%)",
          }}
        />
      </motion.div>

      {/* Subtle Floating Gold Dust */}
      <GoldParticles density="low" />

      {/* Delicate Ornamental Arch & Corner Framing */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[var(--royal-secondary)]/30">
        <FloralCorner className="absolute top-0 left-0 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/65" />
        <FloralCorner
          flipX
          className="absolute top-0 right-0 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/65"
        />
        <FloralCorner
          flipY
          className="absolute bottom-0 left-0 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/65"
        />
        <FloralCorner
          flipX
          flipY
          className="absolute bottom-0 right-0 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/65"
        />
      </div>

      {/* Central Editorial Typography */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 pb-16 sm:pb-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-2.5 sm:mb-4 text-[var(--royal-secondary)]/85"
        >
          <LotusMandala className="h-10 w-10 sm:h-16 sm:w-16" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-royal-crest text-[10px] sm:text-xs tracking-[0.34em] sm:tracking-[0.38em] uppercase text-[var(--royal-secondary)]"
        >
          The Wedding Celebration
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 sm:mt-5 font-heading text-4xl sm:text-7xl md:text-8xl font-medium tracking-tight leading-[1.02] text-[#FDF8F0] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
        >
          <span className="inline">{config.couple.groom}</span>
          <span className="mx-2 sm:mx-5 inline-block font-script text-3xl sm:text-6xl md:text-7xl font-normal text-[var(--royal-secondary)]">
            &amp;
          </span>
          <span className="inline">{config.couple.bride}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="w-full max-w-xs"
        >
          <OrnamentalDivider tone="ivory" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg font-heading italic text-base sm:text-2xl text-[#F8F2E9]/90"
        >
          {config.couple.description}
        </motion.p>

        {/* Wedding Date & Venue Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-8 inline-flex flex-col sm:flex-row items-center gap-1.5 sm:gap-5 border-y border-[var(--royal-secondary)]/45 bg-black/30 px-5 sm:px-6 py-2.5 sm:py-3 backdrop-blur-[2px]"
        >
          <span className="font-royal-crest text-[11px] sm:text-sm tracking-[0.22em] uppercase text-[#F2DEB0]">
            {formattedDate}
          </span>
          <span className="hidden sm:inline h-1 w-1 rounded-full bg-[var(--royal-secondary)]" />
          <span className="font-royal-crest text-[11px] sm:text-sm tracking-[0.18em] uppercase text-[#F8F2E9]/90">
            {config.venue.name} · {config.venue.city || config.venue.address}
          </span>
        </motion.div>

        {config.couple.hashtag && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-3 sm:mt-4 text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[var(--royal-secondary)]/80"
          >
            {config.couple.hashtag}
          </motion.p>
        )}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        aria-label="Scroll to wedding introduction"
        className="absolute bottom-4 sm:bottom-7 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[var(--royal-secondary)]/85 hover:text-[#F2DEB0] transition-colors"
      >
        <span className="font-royal-crest text-[9px] tracking-[0.32em] uppercase">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="block h-7 w-[1px] bg-gradient-to-b from-[var(--royal-secondary)] to-transparent"
        />
      </motion.a>
    </section>
  );
}
