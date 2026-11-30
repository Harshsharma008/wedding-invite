"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import { SafeWeddingImage } from "@/components/ui/SafeWeddingImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatWeddingDate } from "@/lib/date-utils";
import type { WeddingConfig } from "@/types/wedding";

interface VenueSectionProps {
  config: WeddingConfig;
}

export function VenueSection({ config }: VenueSectionProps) {
  const venueImage =
    config.venue.image ||
    config.media.heroImage ||
    "/illustrations/varmala-illustration.svg";
  const formattedDate =
    config.wedding.displayDate || formatWeddingDate(config.wedding.date);

  return (
    <section
      id="venue"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 bg-[#EFE4D3]/65 border-t border-[var(--royal-secondary)]/30"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Royal Destination"
          title="Venue & Directions"
          subtitle="A timeless heritage palace where sandstone arches and candlelit courtyards await your arrival."
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-[var(--royal-secondary)]/60 bg-[#FBF6EE] shadow-[0_24px_65px_rgba(51,37,31,0.12)]"
        >
          {/* Large Venue Photograph */}
          <div className="relative min-h-[300px] sm:min-h-[400px] lg:col-span-7 overflow-hidden">
            <SafeWeddingImage
              src={venueImage}
              alt={`${config.venue.name} in ${config.venue.address}`}
              fallbackLabel={config.venue.name}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E0A10]/45 via-transparent to-transparent" />
          </div>

          {/* Venue Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-center p-7 sm:p-10 lg:p-12 space-y-6">
            {/* Animated Location Pin Badge */}
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--royal-secondary)] bg-[var(--royal-primary)]/10 text-[var(--royal-primary)]">
                <motion.span
                  animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-[var(--royal-secondary)]"
                  aria-hidden="true"
                />
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-royal-crest text-[11px] tracking-[0.26em] uppercase text-[var(--royal-accent)]">
                Palace Sanctuary
              </span>
            </div>

            <div>
              <h3 className="font-heading text-3xl sm:text-4xl font-semibold text-[var(--royal-primary)] leading-tight">
                {config.venue.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--royal-text)]/80">
                {config.venue.address}
              </p>
              {config.venue.landmark && (
                <p className="mt-1 text-xs italic text-[var(--royal-accent)]">
                  {config.venue.landmark}
                </p>
              )}
            </div>

            {config.venue.description && (
              <p className="text-sm leading-relaxed text-[var(--royal-text)]/75">
                {config.venue.description}
              </p>
            )}

            <div className="border-y border-[var(--royal-secondary)]/35 py-4 space-y-2.5 text-sm">
              <div className="flex items-center gap-3 text-[var(--royal-text)]">
                <Calendar
                  className="h-4 w-4 shrink-0 text-[var(--royal-accent)]"
                  aria-hidden="true"
                />
                <span>
                  {config.wedding.day ? `${config.wedding.day}, ` : ""}
                  {formattedDate}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[var(--royal-text)]">
                <Clock
                  className="h-4 w-4 shrink-0 text-[var(--royal-accent)]"
                  aria-hidden="true"
                />
                <span>
                  {config.wedding.startTime}
                  {config.wedding.endTime ? ` – ${config.wedding.endTime}` : ""}
                </span>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={config.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 border border-[var(--royal-primary)] bg-[var(--royal-primary)] px-6 py-3.5 font-royal-crest text-xs tracking-[0.22em] uppercase text-[var(--royal-bg)] transition-colors hover:bg-transparent hover:text-[var(--royal-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-primary)]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
