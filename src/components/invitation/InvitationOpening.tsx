"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles, ChevronRight } from "lucide-react";
import { GoldParticles } from "@/components/ui/GoldParticles";
import {
  FloralCorner,
  LotusMandala,
  PalaceSilhouette,
} from "@/components/ui/RoyalOrnaments";
import {
  formatWeddingDate,
  getCoupleCompactMonogram,
} from "@/lib/date-utils";
import type { WeddingConfig } from "@/types/wedding";

interface InvitationOpeningProps {
  config: WeddingConfig;
  onOpenStart: () => void;
  onComplete: () => void;
}

export function InvitationOpening({
  config,
  onOpenStart,
  onComplete,
}: InvitationOpeningProps) {
  const [isOpening, setIsOpening] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const waxSealRef = useRef<HTMLDivElement | null>(null);
  const sealLeftRef = useRef<HTMLDivElement | null>(null);
  const sealRightRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const monogram = getCoupleCompactMonogram(config.couple);
  const formattedDate =
    config.wedding.displayDate || formatWeddingDate(config.wedding.date);

  const isOpeningRef = useRef(false);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isOpeningRef.current) {
        onCompleteRef.current();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      timelineRef.current?.kill();
    };
  }, []);

  const handleOpen = () => {
    if (isOpeningRef.current) return;
    isOpeningRef.current = true;
    setIsOpening(true);
    onOpenStart();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let completed = false;
    const finishOpening = () => {
      if (completed) return;
      completed = true;
      onComplete();
    };

    if (prefersReduced) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        onComplete: finishOpening,
      });
      return;
    }

    // Safety fallback ensures opening never remains stuck
    const fallbackTimer = window.setTimeout(finishOpening, 4000);

    const tl = gsap.timeline({
      onComplete: () => {
        window.clearTimeout(fallbackTimer);
        finishOpening();
      },
    });
    timelineRef.current = tl;

    tl.to(ctaRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.35,
      ease: "power2.out",
    })
      // 1. Wax seal shimmer & break apart
      .to(
        waxSealRef.current,
        {
          scale: 1.1,
          duration: 0.25,
          ease: "power2.out",
        },
        "<"
      )
      .to(sealLeftRef.current, {
        x: -26,
        y: 10,
        rotation: -28,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      })
      .to(
        sealRightRef.current,
        {
          x: 26,
          y: 12,
          rotation: 28,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
        },
        "<"
      )
      // 2. Envelope top flap opens smoothly in 3D
      .to(
        flapRef.current,
        {
          rotateX: -178,
          duration: 0.95,
          ease: "power3.inOut",
          onUpdate: function () {
            if (flapRef.current && this.progress() > 0.45) {
              flapRef.current.style.zIndex = "5";
            }
          },
        },
        "-=0.25"
      )
      // 3. Royal invitation card rises out of the envelope
      .to(
        cardRef.current,
        {
          y: -86,
          scale: 1.03,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
        },
        "-=0.35"
      )
      .to(
        glowRef.current,
        {
          opacity: 0.95,
          scale: 1.25,
          duration: 0.85,
          ease: "power2.out",
        },
        "<"
      )
      // 4. Whole envelope recedes softly while card & gold shimmer transition to website
      .to(
        envelopeRef.current,
        {
          scale: 1.08,
          y: 18,
          duration: 0.75,
          ease: "power2.inOut",
        },
        "+=0.35"
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
        },
        "-=0.45"
      );
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation from ${config.couple.groom} and ${config.couple.bride}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 py-6 royal-maroon-surface select-none"
    >
      {/* Background Palace Silhouette & Subtle Gold Dust */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center text-[var(--royal-secondary)]/15">
        <PalaceSilhouette className="w-[900px] max-w-none h-auto translate-y-4" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-[var(--royal-secondary)]/10">
        <LotusMandala className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px]" />
      </div>

      <GoldParticles density="medium" />

      {/* Outer Ornamental Corner Borders */}
      <div className="pointer-events-none absolute inset-3 sm:inset-6 border border-[var(--royal-secondary)]/30">
        <FloralCorner className="absolute top-0 left-0 w-16 h-16 sm:w-24 sm:h-24 text-[var(--royal-secondary)]/70" />
        <FloralCorner
          flipX
          className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 text-[var(--royal-secondary)]/70"
        />
        <FloralCorner
          flipY
          className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 text-[var(--royal-secondary)]/70"
        />
        <FloralCorner
          flipX
          flipY
          className="absolute bottom-0 right-0 w-16 h-16 sm:w-24 sm:h-24 text-[var(--royal-secondary)]/70"
        />
      </div>

      {/* Skip Animation Option */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-8 right-8 sm:top-11 sm:right-14 z-30 inline-flex items-center gap-1 rounded-full border border-[var(--royal-secondary)]/45 bg-black/25 px-3.5 py-1.5 font-royal-crest text-[10px] tracking-[0.22em] uppercase text-[var(--royal-bg)]/85 transition-colors hover:border-[var(--royal-secondary)] hover:text-[var(--royal-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-secondary)]"
      >
        Skip
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
      </button>

      {/* Top Royal Eyebrow */}
      <div className="relative z-20 mb-5 sm:mb-7 text-center">
        {config.families.auspiciousInvocation && (
          <p className="text-xs sm:text-sm tracking-[0.18em] text-[var(--royal-secondary)]/90 mb-1.5">
            {config.families.auspiciousInvocation}
          </p>
        )}
        <p className="font-royal-crest text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[var(--royal-bg)]/85">
          You Are Cordially Invited
        </p>
      </div>

      {/* Envelope Stage */}
      <div
        ref={envelopeRef}
        className="relative z-20 w-full max-w-[330px] sm:max-w-[440px]"
        style={{ perspective: "1200px" }}
      >
        {/* Warm Golden Aura Behind Envelope */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute -inset-6 rounded-2xl opacity-30 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,112,0.35) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Envelope Body */}
        <div className="relative aspect-[4/2.85] w-full rounded-sm shadow-[0_30px_70px_rgba(12,4,6,0.65)]">
          {/* Inner Gold-Lined Pocket */}
          <div className="absolute inset-0 rounded-sm bg-gradient-to-b from-[#DFC592] via-[#C9A463] to-[#A67C52] p-[1px]">
            <div className="h-full w-full rounded-sm bg-[#2D0D17] opacity-90" />
          </div>

          {/* Emerging Royal Invitation Card */}
          <div
            ref={cardRef}
            className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-[2px] border border-[var(--royal-secondary)]/80 bg-[#FBF6EE] px-4 py-4 text-center opacity-0 shadow-2xl"
          >
            <div className="pointer-events-none absolute inset-1.5 border border-[var(--royal-secondary)]/45" />
            <p className="font-royal-crest text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[var(--royal-accent)]">
              The Wedding Celebration
            </p>
            <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-medium text-[var(--royal-primary)]">
              {config.couple.groom} <span className="italic text-[var(--royal-accent)]">&amp;</span>{" "}
              {config.couple.bride}
            </h2>
            <p className="mt-1 text-[11px] sm:text-xs tracking-[0.15em] uppercase text-[var(--royal-text)]/75">
              {formattedDate}
            </p>
          </div>

          {/* Antique Ivory Front Pocket & Gold Floral Borders */}
          <div
            className="absolute inset-0 z-20 overflow-hidden rounded-sm royal-paper-texture border border-[var(--royal-secondary)]/75"
            style={{
              clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            {/* Diagonal envelope fold shading */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background:
                  "linear-gradient(150deg, rgba(166,124,82,0.28) 0%, transparent 48%, rgba(51,37,31,0.16) 100%)",
              }}
            />
            <div className="absolute inset-2 border border-[var(--royal-secondary)]/45 pointer-events-none" />
            <FloralCorner
              flipY
              className="absolute bottom-1 left-1 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-accent)]/60"
            />
            <FloralCorner
              flipX
              flipY
              className="absolute bottom-1 right-1 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-accent)]/60"
            />

            {/* Couple Names on Envelope Front */}
            <div className="absolute inset-x-0 bottom-4 sm:bottom-6 px-6 text-center">
              <p className="font-royal-crest text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[var(--royal-accent)]">
                {config.families.invitationText}
              </p>
              <h1 className="mt-1 font-heading text-2xl sm:text-4xl font-semibold tracking-wide text-[var(--royal-primary)]">
                {config.couple.groom}{" "}
                <span className="font-script text-2xl sm:text-3xl font-normal text-[var(--royal-accent)]">
                  &amp;
                </span>{" "}
                {config.couple.bride}
              </h1>
              <p className="mt-1 text-[11px] sm:text-xs tracking-[0.14em] text-[var(--royal-text)]/70">
                {formattedDate} · {config.venue.city || config.venue.name}
              </p>
            </div>
          </div>

          {/* Top Hinged Flap */}
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 h-[56%] z-30 origin-top"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="h-full w-full royal-paper-texture border-t border-x border-[var(--royal-secondary)]/80 shadow-[0_6px_16px_rgba(51,37,31,0.18)]"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                backfaceVisibility: "hidden",
              }}
            >
              <div
                className="h-full w-full"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(212,175,112,0.14) 0%, rgba(166,124,82,0.06) 100%)",
                }}
              />
            </div>
          </div>

          {/* Royal Wax Seal with Wedding Monogram */}
          <div
            ref={waxSealRef}
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            aria-label="Break wax seal to open wedding invitation"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpen();
              }
            }}
            className="absolute left-1/2 top-[47%] z-40 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--royal-secondary)] rounded-full"
          >
            <div className="relative h-16 w-16 sm:h-20 sm:w-20 drop-shadow-[0_8px_18px_rgba(35,8,15,0.48)]">
              {/* Left Half of Wax Seal */}
              <div
                ref={sealLeftRef}
                className="absolute inset-0"
                style={{ clipPath: "inset(0 50% 0 0)" }}
              >
                <WaxSealBody monogram={monogram} primaryColor={config.design.primaryColor} />
              </div>
              {/* Right Half of Wax Seal */}
              <div
                ref={sealRightRef}
                className="absolute inset-0"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              >
                <WaxSealBody monogram={monogram} primaryColor={config.design.primaryColor} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive CTA */}
      <div ref={ctaRef} className="relative z-20 mt-8 sm:mt-10 text-center">
        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[var(--royal-secondary)]/85 bg-[#2A0A14]/70 px-7 py-3.5 font-royal-crest text-xs sm:text-sm tracking-[0.24em] uppercase text-[var(--royal-bg)] shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-[#F2DEB0] hover:bg-[var(--royal-secondary)] hover:text-[#2A0A14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-secondary)]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--royal-secondary)] transition-colors group-hover:text-[#2A0A14]" aria-hidden="true" />
          <span>Open Your Invitation</span>
        </button>
        <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-[var(--royal-bg)]/60">
          Tap the seal or button to unseal
        </p>
      </div>
    </div>
  );
}

function WaxSealBody({
  monogram,
  primaryColor,
}: {
  monogram: string;
  primaryColor: string;
}) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center rounded-full"
      style={{
        background: `radial-gradient(circle at 35% 30%, #8E2C49 0%, ${primaryColor} 65%, #3B0C1A 100%)`,
        border: "2px solid rgba(212, 175, 112, 0.72)",
      }}
    >
      <div className="flex h-[78%] w-[78%] items-center justify-center rounded-full border border-dashed border-[var(--royal-secondary)]/65">
        <span className="font-royal-crest text-sm sm:text-base font-semibold tracking-[0.12em] text-[#F2DEB0] drop-shadow-sm">
          {monogram}
        </span>
      </div>
    </div>
  );
}
