"use client";

import { motion } from "framer-motion";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const textTone =
    tone === "light" ? "text-[var(--royal-bg)]" : "text-[var(--royal-text)]";
  const subTone =
    tone === "light"
      ? "text-[var(--royal-bg)]/80"
      : "text-[var(--royal-text)]/75";
  const eyebrowTone =
    tone === "light"
      ? "text-[var(--royal-secondary)]"
      : "text-[var(--royal-accent)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCentered ? "text-center mx-auto" : "text-left"} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p
          className={`font-royal-crest text-[11px] sm:text-xs tracking-[0.3em] uppercase mb-3 ${eyebrowTone}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-heading text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.12] ${textTone}`}
      >
        {title}
      </h2>
      {isCentered && (
        <OrnamentalDivider tone={tone === "light" ? "ivory" : "gold"} />
      )}
      {subtitle && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed font-light ${subTone}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
