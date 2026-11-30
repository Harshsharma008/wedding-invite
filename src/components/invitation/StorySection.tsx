"use client";

import { motion } from "framer-motion";
import { SafeWeddingImage } from "@/components/ui/SafeWeddingImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import type { WeddingConfig } from "@/types/wedding";

interface StorySectionProps {
  config: WeddingConfig;
}

export function StorySection({ config }: StorySectionProps) {
  if (!config.story || config.story.length === 0) return null;

  return (
    <section
      id="story"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 bg-[#F3E9DA] border-y border-[var(--royal-secondary)]/30"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Our Chronicle"
          title="A Story Written in Grace"
          subtitle="Moments across seasons that brought our lives and families together."
        />

        {/* Editorial Vertical Timeline */}
        <div className="relative mt-16 sm:mt-20">
          {/* Central gold spine on desktop */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--royal-secondary)]/65 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-14 sm:space-y-20">
            {config.story.map((chapter, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
                >
                  {/* Gold lotus node on timeline spine */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-5 w-5 items-center justify-center rounded-full border border-[var(--royal-secondary)] bg-[#F3E9DA]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--royal-primary)]" />
                  </div>

                  {/* Image Column */}
                  <div
                    className={`${
                      isLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                    }`}
                  >
                    {chapter.image && (
                      <div className="group relative overflow-hidden border border-[var(--royal-secondary)]/55 bg-[#FBF6EE] p-2.5 shadow-[0_18px_45px_rgba(51,37,31,0.1)]">
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <SafeWeddingImage
                            src={chapter.image}
                            alt={chapter.title}
                            fallbackLabel={chapter.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 42vw"
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`${
                      isLeft
                        ? "md:order-2 md:pl-4 md:text-left"
                        : "md:order-1 md:pr-4 md:text-right"
                    } space-y-2.5`}
                  >
                    {chapter.dateLabel && (
                      <p className="font-royal-crest text-[11px] tracking-[0.24em] uppercase text-[var(--royal-accent)]">
                        {chapter.dateLabel}
                      </p>
                    )}
                    <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-[var(--royal-primary)]">
                      {chapter.title}
                    </h3>
                    {chapter.subtitle && (
                      <p className="font-heading italic text-base sm:text-lg text-[var(--royal-text)]/85">
                        {chapter.subtitle}
                      </p>
                    )}
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--royal-text)]/80">
                      {chapter.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-14">
          <OrnamentalDivider tone="gold" />
        </div>
      </div>
    </section>
  );
}
