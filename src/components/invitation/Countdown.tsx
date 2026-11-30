"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FloralCorner, LotusMandala } from "@/components/ui/RoyalOrnaments";
import { useCountdown } from "@/hooks/useCountdown";
import { formatWeddingDate, getWeekdayName } from "@/lib/date-utils";
import type { WeddingConfig } from "@/types/wedding";

interface CountdownProps {
  config: WeddingConfig;
}

export function Countdown({ config }: CountdownProps) {
  const { days, hours, minutes, seconds, isExpired, isMounted } = useCountdown(
    config.wedding.date,
    config.wedding.startTime,
    config.wedding.timezone
  );

  const formattedDate =
    config.wedding.displayDate || formatWeddingDate(config.wedding.date);
  const weekday = config.wedding.day || getWeekdayName(config.wedding.date);

  const units = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 royal-maroon-surface text-[var(--royal-bg)]"
    >
      {/* Mandala Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-[var(--royal-secondary)]/8">
        <LotusMandala className="w-[480px] h-[480px] sm:w-[640px] sm:h-[640px]" />
      </div>

      <div className="relative mx-auto max-w-5xl border border-[var(--royal-secondary)]/35 px-5 py-12 sm:px-12 sm:py-16">
        <FloralCorner className="pointer-events-none absolute top-1.5 left-1.5 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/60" />
        <FloralCorner
          flipX
          className="pointer-events-none absolute top-1.5 right-1.5 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/60"
        />
        <FloralCorner
          flipY
          className="pointer-events-none absolute bottom-1.5 left-1.5 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/60"
        />
        <FloralCorner
          flipX
          flipY
          className="pointer-events-none absolute bottom-1.5 right-1.5 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/60"
        />

        <SectionHeading
          eyebrow={`${weekday} · ${formattedDate}`}
          title="Counting Down to Forever"
          subtitle={`The auspicious wedding celebration begins at ${config.wedding.startTime} at ${config.venue.name}.`}
          tone="light"
        />

        {isMounted && isExpired ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mt-10 mx-auto max-w-xl border border-[var(--royal-secondary)]/60 bg-black/20 px-6 py-8 text-center"
          >
            <p className="font-royal-crest text-xs tracking-[0.28em] uppercase text-[var(--royal-secondary)]">
              The Royal Celebrations Have Begun
            </p>
            <h3 className="mt-3 font-heading text-3xl sm:text-4xl font-medium text-[#FDF8F0]">
              Joyfully Celebrating {config.couple.groom} &amp; {config.couple.bride}
            </h3>
            <p className="mt-2 text-sm text-[var(--royal-bg)]/80">
              Thank you for blessing this sacred union with your warmth and presence.
            </p>
          </motion.div>
        ) : (
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            {units.map((unit, idx) => {
              const display = isMounted
                ? String(unit.value).padStart(2, "0")
                : "--";

              return (
                <motion.div
                  key={unit.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex flex-col items-center justify-center border border-[var(--royal-secondary)]/45 bg-black/20 px-3 py-6 sm:py-8 backdrop-blur-[2px]"
                >
                  {/* Subtle top arch accent */}
                  <span className="absolute top-1.5 inset-x-1.5 h-2 border-t border-x border-[var(--royal-secondary)]/30 pointer-events-none" />
                  <div className="relative h-12 sm:h-16 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={display}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold tabular-nums gold-foil-text"
                      >
                        {display}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mt-2 font-royal-crest text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[var(--royal-bg)]/80">
                    {unit.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
