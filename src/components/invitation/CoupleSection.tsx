"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FloralCorner,
  LotusMandala,
  PalaceSilhouette,
} from "@/components/ui/RoyalOrnaments";
import type { WeddingConfig } from "@/types/wedding";

interface CoupleSectionProps {
  config: WeddingConfig;
}

export function CoupleSection({ config }: CoupleSectionProps) {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 royal-paper-texture"
    >
      {/* Watermark Palace Architecture */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center text-[var(--royal-accent)]/12">
        <PalaceSilhouette className="w-[760px] max-w-full h-auto" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Framed Editorial Royal Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#FBF6EE]/90 px-6 py-12 sm:px-14 sm:py-16 royal-double-frame shadow-[0_24px_60px_rgba(51,37,31,0.06)]"
        >
          <FloralCorner className="pointer-events-none absolute top-2 left-2 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/70" />
          <FloralCorner
            flipX
            className="pointer-events-none absolute top-2 right-2 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/70"
          />
          <FloralCorner
            flipY
            className="pointer-events-none absolute bottom-2 left-2 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/70"
          />
          <FloralCorner
            flipX
            flipY
            className="pointer-events-none absolute bottom-2 right-2 w-14 h-14 sm:w-20 sm:h-20 text-[var(--royal-secondary)]/70"
          />

          {config.families.auspiciousInvocation && (
            <p className="text-center text-sm sm:text-base tracking-[0.2em] text-[var(--royal-primary)]/85 mb-4">
              {config.families.auspiciousInvocation}
            </p>
          )}

          <SectionHeading
            eyebrow={config.families.invitationText}
            title="Two Souls, One Beautiful Journey"
            subtitle={`With immense joy and gratitude, our families invite you to grace the sacred union of ${config.couple.groomFullName} and ${config.couple.brideFullName}.`}
          />

          {/* Families Crest Layout */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 md:gap-6">
            {/* Groom's Family */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center md:text-right space-y-2"
            >
              <p className="font-royal-crest text-[11px] tracking-[0.26em] uppercase text-[var(--royal-accent)]">
                The Groom
              </p>
              <h3 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--royal-primary)]">
                {config.couple.groomFullName}
              </h3>
              <p className="text-sm sm:text-base text-[var(--royal-text)]/85">
                Son of{" "}
                <span className="font-medium text-[var(--royal-text)]">
                  {config.families.groomParents}
                </span>
              </p>
              {config.families.groomGrandparents && (
                <p className="text-xs italic text-[var(--royal-text)]/65">
                  {config.families.groomGrandparents}
                </p>
              )}
            </motion.div>

            {/* Sacred Lotus Divider */}
            <div className="flex flex-col items-center justify-center">
              <div className="text-[var(--royal-secondary)]">
                <LotusMandala className="w-20 h-20 sm:w-24 sm:h-24" />
              </div>
              <span className="mt-1 font-script text-2xl text-[var(--royal-primary)]">
                weds
              </span>
            </div>

            {/* Bride's Family */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-center md:text-left space-y-2"
            >
              <p className="font-royal-crest text-[11px] tracking-[0.26em] uppercase text-[var(--royal-accent)]">
                The Bride
              </p>
              <h3 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--royal-primary)]">
                {config.couple.brideFullName}
              </h3>
              <p className="text-sm sm:text-base text-[var(--royal-text)]/85">
                Daughter of{" "}
                <span className="font-medium text-[var(--royal-text)]">
                  {config.families.brideParents}
                </span>
              </p>
              {config.families.brideGrandparents && (
                <p className="text-xs italic text-[var(--royal-text)]/65">
                  {config.families.brideGrandparents}
                </p>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
