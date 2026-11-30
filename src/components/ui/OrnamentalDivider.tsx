"use client";

import { motion } from "framer-motion";

interface OrnamentalDividerProps {
  className?: string;
  tone?: "gold" | "maroon" | "ivory";
}

export function OrnamentalDivider({
  className = "",
  tone = "gold",
}: OrnamentalDividerProps) {
  const colorClass =
    tone === "ivory"
      ? "text-[var(--royal-bg)]/80"
      : tone === "maroon"
      ? "text-[var(--royal-primary)]"
      : "text-[var(--royal-secondary)]";

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.75 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-center gap-3 my-4 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-current opacity-70" />
      <svg
        viewBox="0 0 64 24"
        className="w-14 h-5 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="8" cy="12" r="1.5" fill="currentColor" opacity="0.75" />
        <path
          d="M14 12 L22 12"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.75"
        />
        {/* Central Mughal diamond & lotus petals */}
        <path
          d="M32 3 C34.5 7.5, 36.5 9.5, 41 12 C36.5 14.5, 34.5 16.5, 32 21 C29.5 16.5, 27.5 14.5, 23 12 C27.5 9.5, 29.5 7.5, 32 3 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <circle cx="32" cy="12" r="2" fill="currentColor" />
        <path
          d="M42 12 L50 12"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.75"
        />
        <circle cx="56" cy="12" r="1.5" fill="currentColor" opacity="0.75" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-current opacity-70" />
    </motion.div>
  );
}
