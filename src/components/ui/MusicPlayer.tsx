"use client";

import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  isAvailable: boolean;
  isSynthesizedFallback: boolean;
  onToggle: () => void;
}

export function MusicPlayer({
  isPlaying,
  isAvailable,
  isSynthesizedFallback,
  onToggle,
}: MusicPlayerProps) {
  if (!isAvailable) return null;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
      title={
        isPlaying
          ? isSynthesizedFallback
            ? "Playing Royal Ambient Soundscape (Click to pause)"
            : "Pause Royal Music"
          : "Play Royal Music"
      }
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[var(--royal-secondary)]/60 bg-[var(--royal-primary)]/95 px-3.5 py-2.5 text-[var(--royal-bg)] shadow-[0_10px_30px_rgba(40,12,20,0.32)] backdrop-blur-sm transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-secondary)]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--royal-secondary)]/50 bg-[var(--royal-secondary)]/15 text-[var(--royal-secondary)]">
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>

      {/* Animated Equalizer Bars */}
      <span className="flex items-end gap-[3px] h-3.5 pr-1" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <motion.span
            key={bar}
            className="w-[2px] rounded-full bg-[var(--royal-secondary)]"
            animate={
              isPlaying
                ? {
                    height: ["4px", `${10 + (bar % 2) * 4}px`, "5px", "13px", "4px"],
                  }
                : { height: "4px" }
            }
            transition={
              isPlaying
                ? {
                    duration: 1.1 + bar * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.25 }
            }
          />
        ))}
      </span>

      <span className="hidden sm:inline font-royal-crest text-[10px] tracking-[0.2em] uppercase text-[var(--royal-bg)]/90">
        {isPlaying ? "Playing" : "Music"}
      </span>
    </motion.button>
  );
}
