"use client";

import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";
import { SafeWeddingImage } from "@/components/ui/SafeWeddingImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MughalArchOverlay } from "@/components/ui/RoyalOrnaments";
import { formatWeddingDate } from "@/lib/date-utils";
import { buildGoogleCalendarUrl } from "@/lib/calendar-utils";
import type { FunctionTheme, WeddingConfig, WeddingFunction } from "@/types/wedding";

interface FunctionsSectionProps {
  config: WeddingConfig;
}

const THEME_ACCENTS: Record<
  FunctionTheme,
  { badgeBg: string; borderTint: string; label: string }
> = {
  emerald: {
    badgeBg: "bg-[#1B4332] text-[#F4EDE1]",
    borderTint: "border-[#2D6A4F]/40",
    label: "Mehendi Hues",
  },
  gold: {
    badgeBg: "bg-[#8C6223] text-[#FDF8F0]",
    borderTint: "border-[#D4AF70]/60",
    label: "Golden Soiree",
  },
  maroon: {
    badgeBg: "bg-[#651D32] text-[#F8F2E9]",
    borderTint: "border-[#651D32]/45",
    label: "Royal Ceremony",
  },
  ivory: {
    badgeBg: "bg-[#5C4438] text-[#F8F2E9]",
    borderTint: "border-[#A67C52]/45",
    label: "Ivory Grace",
  },
  royal: {
    badgeBg: "bg-[#651D32] text-[#F8F2E9]",
    borderTint: "border-[#D4AF70]/50",
    label: "Celebration",
  },
};

function FunctionEditorialCard({
  fn,
  index,
  config,
}: {
  fn: WeddingFunction;
  index: number;
  config: WeddingConfig;
}) {
  const isReversed = index % 2 === 1;
  const themeStyle = THEME_ACCENTS[fn.theme || "royal"] || THEME_ACCENTS.royal;
  const formattedDate = formatWeddingDate(fn.date, { includeDay: true });
  const imageSrc =
    fn.image ||
    config.media.heroImage ||
    "/illustrations/wedding-illustration.svg";

  const calendarUrl = buildGoogleCalendarUrl({
    title: `${fn.name} — ${config.couple.groom} & ${config.couple.bride}`,
    description: `${fn.description}\nVenue: ${fn.venue}, ${fn.address}`,
    location: `${fn.venue}, ${fn.address}`,
    date: fn.date,
    startTime: fn.time,
    endTime: fn.endTime,
    timezone: config.wedding.timezone,
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
    >
      {/* Editorial Mughal Arch Framed Photograph */}
      <div
        className={`lg:col-span-6 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="group relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-t-[180px] rounded-b-sm border border-[var(--royal-secondary)]/55 bg-[#EFE4D3] p-3 shadow-[0_22px_55px_rgba(51,37,31,0.12)]">
          <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-[168px]">
            <SafeWeddingImage
              src={imageSrc}
              alt={`${fn.name} at ${fn.venue}`}
              fallbackLabel={fn.name}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0A10]/45 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-2 text-[var(--royal-secondary)]/75">
              <MughalArchOverlay className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Details Column */}
      <div
        className={`lg:col-span-6 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        } space-y-5`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-royal-crest text-xs tracking-[0.28em] uppercase text-[var(--royal-accent)]">
            Ceremony 0{index + 1}
          </span>
          <span
            className={`px-3 py-1 text-[10px] font-royal-crest tracking-[0.2em] uppercase ${themeStyle.badgeBg}`}
          >
            {themeStyle.label}
          </span>
        </div>

        <div>
          <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-[var(--royal-primary)] leading-tight">
            {fn.name}
          </h3>
          {fn.subtitle && (
            <p className="mt-1.5 font-heading italic text-lg sm:text-xl text-[var(--royal-accent)]">
              {fn.subtitle}
            </p>
          )}
        </div>

        <div className={`border-y py-4 space-y-2.5 ${themeStyle.borderTint}`}>
          <div className="flex items-start gap-3 text-sm sm:text-base text-[var(--royal-text)]">
            <Clock
              className="h-4 w-4 mt-1 shrink-0 text-[var(--royal-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">{formattedDate}</p>
              <p className="text-[var(--royal-text)]/75">
                {fn.time}
                {fn.endTime ? ` – ${fn.endTime}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 text-sm sm:text-base text-[var(--royal-text)]">
            <MapPin
              className="h-4 w-4 mt-1 shrink-0 text-[var(--royal-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">{fn.venue}</p>
              <p className="text-[var(--royal-text)]/75">{fn.address}</p>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[var(--royal-text)]/85">
          {fn.description}
        </p>

        {fn.dressCode && (
          <p className="text-xs sm:text-sm text-[var(--royal-text)]/80">
            <span className="font-royal-crest uppercase tracking-[0.18em] text-[var(--royal-primary)] mr-2">
              Attire:
            </span>
            <span className="italic">{fn.dressCode}</span>
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={fn.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--royal-primary)] bg-[var(--royal-primary)] px-5 py-2.5 font-royal-crest text-[11px] tracking-[0.2em] uppercase text-[var(--royal-bg)] transition-colors hover:bg-transparent hover:text-[var(--royal-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-primary)]"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            Directions
          </a>

          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--royal-accent)]/70 bg-transparent px-5 py-2.5 font-royal-crest text-[11px] tracking-[0.2em] uppercase text-[var(--royal-text)] transition-colors hover:border-[var(--royal-primary)] hover:bg-[var(--royal-secondary)]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-accent)]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[var(--royal-primary)]" aria-hidden="true" />
            Add to Calendar
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function FunctionsSection({ config }: FunctionsSectionProps) {
  if (!config.functions || config.functions.length === 0) return null;

  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 px-4 sm:px-6 royal-paper-texture"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Royal Itinerary"
          title="Wedding Celebrations"
          subtitle="Each gathering has been thoughtfully curated to honour timeless Indian traditions and shared joy."
        />

        <div className="mt-16 sm:mt-20 space-y-20 sm:space-y-28">
          {config.functions.map((fn, index) => (
            <FunctionEditorialCard
              key={fn.id}
              fn={fn}
              index={index}
              config={config}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
