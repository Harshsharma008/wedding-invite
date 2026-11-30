"use client";

import type { CSSProperties } from "react";
import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { InvitationOpening } from "@/components/invitation/InvitationOpening";
import { HeroSection } from "@/components/invitation/HeroSection";
import { CoupleSection } from "@/components/invitation/CoupleSection";
import { Countdown } from "@/components/invitation/Countdown";
import { FunctionsSection } from "@/components/invitation/FunctionsSection";
import { StorySection } from "@/components/invitation/StorySection";
import { GallerySection } from "@/components/invitation/GallerySection";
import { VenueSection } from "@/components/invitation/VenueSection";
// Contact / RSVP form commented out for now until needed
// import { RSVPSection } from "@/components/invitation/RSVPSection";
import { ClosingSection } from "@/components/invitation/ClosingSection";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import type { WeddingConfig } from "@/types/wedding";

interface WeddingExperienceProps {
  config: WeddingConfig;
  hasAudioAsset: boolean;
}

export function WeddingExperience({
  config,
  hasAudioAsset,
}: WeddingExperienceProps) {
  const [showOpening, setShowOpening] = useState(config.design.openingAnimation);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowStickyNav(latest > 160);
  });

  const music = useMusicPlayer({
    src: config.media.backgroundMusic,
    enabled: config.design.musicEnabled,
    hasAudioAsset,
  });

  const handleOpenStart = useCallback(() => {
    void music.startFromInteraction();
  }, [music]);

  const handleOpeningComplete = useCallback(() => {
    setShowOpening(false);
  }, []);

  const themeStyle = {
    "--royal-primary": config.design.primaryColor,
    "--royal-secondary": config.design.secondaryColor,
    "--royal-bg": config.design.backgroundColor,
    "--royal-text": config.design.textColor,
    "--royal-accent": config.design.accentColor,
    "--font-heading-custom": `"${config.design.fontHeading}", var(--font-cormorant), Georgia, serif`,
    "--font-body-custom": `"${config.design.fontBody}", var(--font-dm-sans), system-ui, sans-serif`,
  } as CSSProperties;

  const navItems = [
    { href: "#introduction", label: "Invitation", visible: true },
    {
      href: "#events",
      label: "Ceremonies",
      visible: config.functions && config.functions.length > 0,
    },
    {
      href: "#story",
      label: "Our Story",
      visible: Boolean(config.story && config.story.length > 0),
    },
    {
      href: "#gallery",
      label: "Gallery",
      visible: Boolean(config.media.gallery && config.media.gallery.length > 0),
    },
    { href: "#venue", label: "Venue", visible: true },
    { href: "#rsvp", label: "RSVP", visible: config.rsvp.enabled },
  ].filter((item) => item.visible);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={themeStyle}
        className="relative min-h-screen bg-[var(--royal-bg)] text-[var(--royal-text)] font-sans"
      >
        {/* Cinematic Envelope & Wax Seal Opening */}
        {showOpening && (
          <InvitationOpening
            config={config}
            onOpenStart={handleOpenStart}
            onComplete={handleOpeningComplete}
          />
        )}

        {/* Top Gold Scroll Progress Bar */}
        <ScrollProgress />

        {/* Subtle Floating Editorial Navigation (Appears on Scroll) */}
        <AnimatePresence>
          {showStickyNav && !showOpening && (
            <motion.header
              initial={{ y: -64, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -64, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 inset-x-0 z-30 border-b border-[var(--royal-secondary)]/30 bg-[var(--royal-bg)]/92 backdrop-blur-md shadow-[0_8px_24px_rgba(51,37,31,0.06)]"
            >
              <nav
                aria-label="Wedding invitation sections"
                className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3"
              >
                <a
                  href="#hero"
                  className="font-heading text-lg sm:text-xl font-semibold tracking-wide text-[var(--royal-primary)] whitespace-nowrap"
                >
                  {config.couple.groom}{" "}
                  <span className="italic text-[var(--royal-accent)]">&amp;</span>{" "}
                  {config.couple.bride}
                </a>

                <ul className="hidden md:flex items-center gap-6">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="font-royal-crest text-[11px] tracking-[0.2em] uppercase text-[var(--royal-text)]/80 transition-colors hover:text-[var(--royal-primary)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>

                {config.rsvp.enabled && (
                  <a
                    href="#rsvp"
                    className="inline-flex items-center border border-[var(--royal-primary)] px-3.5 py-1.5 font-royal-crest text-[10px] tracking-[0.22em] uppercase text-[var(--royal-primary)] transition-colors hover:bg-[var(--royal-primary)] hover:text-[var(--royal-bg)]"
                  >
                    RSVP
                  </a>
                )}
              </nav>
            </motion.header>
          )}
        </AnimatePresence>

        <main>
          <HeroSection config={config} />
          <CoupleSection config={config} />
          <Countdown config={config} />
          <FunctionsSection config={config} />
          <StorySection config={config} />
          <GallerySection config={config} />
          <VenueSection config={config} />
          {/* Contact / RSVP form commented out for now */}
          {/* <RSVPSection config={config} /> */}
        </main>

        <ClosingSection config={config} />

        {/* Floating Royal Music Control */}
        <MusicPlayer
          isPlaying={music.isPlaying}
          isAvailable={music.isAvailable}
          isSynthesizedFallback={music.isSynthesizedFallback}
          onToggle={() => void music.toggle()}
        />
      </div>
    </MotionConfig>
  );
}
