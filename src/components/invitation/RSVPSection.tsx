"use client";

import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FloralCorner } from "@/components/ui/RoyalOrnaments";
import { formatWeddingDate } from "@/lib/date-utils";
import {
  buildWhatsappRsvpUrl,
  type RsvpSubmissionPayload,
} from "@/lib/whatsapp-utils";
import type { WeddingConfig } from "@/types/wedding";

interface RSVPSectionProps {
  config: WeddingConfig;
}

export function RSVPSection({ config }: RSVPSectionProps) {
  const [submittedData, setSubmittedData] =
    useState<RsvpSubmissionPayload | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const maxGuests = config.rsvp.maxGuests ?? 6;
  const hasFunctions = config.functions.length > 0;

  const rsvpSchema = useMemo(
    () =>
      z
        .object({
          guestName: z
            .string()
            .trim()
            .min(2, "Please enter your full name (at least 2 characters).")
            .max(100, "Name must be under 100 characters."),
          attending: z.enum(["yes", "no"]),
          guestCount: z.number().int().min(1).max(maxGuests),
          selectedFunctions: z.array(z.string()),
          message: z.string().max(500, "Message must be under 500 characters.").optional(),
        })
        .superRefine((val, ctx) => {
          if (
            val.attending === "yes" &&
            hasFunctions &&
            val.selectedFunctions.length === 0
          ) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: "Please select at least one ceremony you plan to attend.",
              path: ["selectedFunctions"],
            });
          }
        }),
    [maxGuests, hasFunctions]
  );

  type RsvpFormValues = z.infer<typeof rsvpSchema>;

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RsvpFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      guestName: "",
      attending: "yes",
      guestCount: 2,
      selectedFunctions: config.functions.map((fn) => fn.id),
      message: "",
    },
  });

  const attendingValue = useWatch({ control, name: "attending" });
  const selectedFunctions = useWatch({ control, name: "selectedFunctions" });

  if (!config.rsvp.enabled) return null;

  const toggleFunction = (fnId: string) => {
    const current = selectedFunctions || [];
    const next = current.includes(fnId)
      ? current.filter((id) => id !== fnId)
      : [...current, fnId];
    setValue("selectedFunctions", next, { shouldValidate: true });
  };

  const onSubmit = async (data: RsvpFormValues) => {
    setSubmitError(null);

    try {
      // Optional backend integration hook: posts to configured API endpoint when provided
      if (config.rsvp.apiEndpoint) {
        const res = await fetch(config.rsvp.apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) {
          throw new Error("Unable to reach RSVP service. Please send via WhatsApp below.");
        }
      } else {
        // Brief deliberate pause for tactile confirmation feedback
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      setSubmittedData(data);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong while preparing your RSVP."
      );
    }
  };

  const whatsappUrl = submittedData
    ? buildWhatsappRsvpUrl(config, submittedData)
    : "";

  const deadlineFormatted = config.rsvp.deadline
    ? formatWeddingDate(config.rsvp.deadline)
    : null;

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 royal-paper-texture"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Kindly Respond"
          title="Royal RSVP"
          subtitle={
            deadlineFormatted
              ? `We would be deeply honoured by your presence. Kindly share your response by ${deadlineFormatted}.`
              : "We would be deeply honoured by your presence. Kindly share your response below."
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 bg-[#FBF6EE] px-6 py-10 sm:px-12 sm:py-12 royal-double-frame shadow-[0_24px_65px_rgba(51,37,31,0.08)]"
        >
          <FloralCorner className="pointer-events-none absolute top-2 left-2 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/65" />
          <FloralCorner
            flipX
            className="pointer-events-none absolute top-2 right-2 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/65"
          />
          <FloralCorner
            flipY
            className="pointer-events-none absolute bottom-2 left-2 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/65"
          />
          <FloralCorner
            flipX
            flipY
            className="pointer-events-none absolute bottom-2 right-2 w-12 h-12 sm:w-16 sm:h-16 text-[var(--royal-secondary)]/65"
          />

          {submittedData ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="py-6 text-center space-y-5"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[var(--royal-secondary)] bg-[var(--royal-primary)]/10 text-[var(--royal-primary)]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>

              <div>
                <p className="font-royal-crest text-xs tracking-[0.25em] uppercase text-[var(--royal-accent)]">
                  RSVP Prepared
                </p>
                <h3 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[var(--royal-primary)]">
                  Thank You, {submittedData.guestName}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--royal-text)]/80 max-w-md mx-auto">
                  {config.rsvp.apiEndpoint
                    ? "Your RSVP has been recorded. You may also send a direct WhatsApp confirmation to our wedding concierge."
                    : "Your response is ready! Please tap below to send your confirmed RSVP directly to our family on WhatsApp."}
                </p>
              </div>

              <div className="mx-auto max-w-md border border-[var(--royal-secondary)]/45 bg-[#F6EEE1] p-4 text-left text-xs sm:text-sm space-y-1.5 text-[var(--royal-text)]/85">
                <p>
                  <span className="font-medium text-[var(--royal-primary)]">Status:</span>{" "}
                  {submittedData.attending === "yes"
                    ? `Joyfully Attending (${submittedData.guestCount} ${
                        submittedData.guestCount === 1 ? "Guest" : "Guests"
                      })`
                    : "Regretfully Unable to Attend"}
                </p>
                {submittedData.attending === "yes" &&
                  submittedData.selectedFunctions.length > 0 && (
                    <p>
                      <span className="font-medium text-[var(--royal-primary)]">
                        Ceremonies:
                      </span>{" "}
                      {config.functions
                        .filter((f) => submittedData.selectedFunctions.includes(f.id))
                        .map((f) => f.name)
                        .join(", ")}
                    </p>
                  )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#1B4332] px-6 py-3.5 font-royal-crest text-xs tracking-[0.2em] uppercase text-[#F8F2E9] transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="inline-flex w-full sm:w-auto items-center justify-center border border-[var(--royal-accent)]/60 px-5 py-3.5 font-royal-crest text-xs tracking-[0.2em] uppercase text-[var(--royal-text)] transition-colors hover:border-[var(--royal-primary)]"
                >
                  Edit Response
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
              {/* Guest Name */}
              <div>
                <label
                  htmlFor="rsvp-guest-name"
                  className="block font-royal-crest text-[11px] tracking-[0.22em] uppercase text-[var(--royal-primary)] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="rsvp-guest-name"
                  type="text"
                  placeholder="e.g., Aarav & Meera Kapoor"
                  {...register("guestName")}
                  className="w-full border border-[var(--royal-accent)]/45 bg-white/75 px-4 py-3 text-sm sm:text-base text-[var(--royal-text)] placeholder:text-[var(--royal-text)]/40 focus:border-[var(--royal-primary)] focus:outline-none"
                />
                {errors.guestName && (
                  <p className="mt-1.5 text-xs text-[#9B1C31]">
                    {errors.guestName.message}
                  </p>
                )}
              </div>

              {/* Attending Toggle */}
              <div>
                <span className="block font-royal-crest text-[11px] tracking-[0.22em] uppercase text-[var(--royal-primary)] mb-2">
                  Will You Join Us? *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { value: "yes" as const, label: "Joyfully Accepts" },
                    { value: "no" as const, label: "Regretfully Declines" },
                  ].map((option) => {
                    const active = attendingValue === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setValue("attending", option.value, {
                            shouldValidate: true,
                          })
                        }
                        className={`flex items-center justify-center gap-2 border px-4 py-3 text-sm font-medium transition-colors ${
                          active
                            ? "border-[var(--royal-primary)] bg-[var(--royal-primary)] text-[var(--royal-bg)]"
                            : "border-[var(--royal-accent)]/45 bg-white/60 text-[var(--royal-text)] hover:border-[var(--royal-primary)]/70"
                        }`}
                      >
                        {active && <Check className="h-4 w-4" aria-hidden="true" />}
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {attendingValue === "yes" && (
                <>
                  {/* Guest Count */}
                  <div>
                    <label
                      htmlFor="rsvp-guest-count"
                      className="block font-royal-crest text-[11px] tracking-[0.22em] uppercase text-[var(--royal-primary)] mb-2"
                    >
                      Number of Guests *
                    </label>
                    <select
                      id="rsvp-guest-count"
                      {...register("guestCount", { valueAsNumber: true })}
                      className="w-full border border-[var(--royal-accent)]/45 bg-white/75 px-4 py-3 text-sm sm:text-base text-[var(--royal-text)] focus:border-[var(--royal-primary)] focus:outline-none"
                    >
                      {Array.from({ length: maxGuests }).map((_, i) => {
                        const count = i + 1;
                        return (
                          <option key={count} value={count}>
                            {count} {count === 1 ? "Guest" : "Guests"}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* Functions Selection */}
                  {hasFunctions && (
                    <div>
                      <span className="block font-royal-crest text-[11px] tracking-[0.22em] uppercase text-[var(--royal-primary)] mb-2.5">
                        Ceremonies Attending *
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {config.functions.map((fn) => {
                          const checked = selectedFunctions?.includes(fn.id);
                          return (
                            <button
                              key={fn.id}
                              type="button"
                              onClick={() => toggleFunction(fn.id)}
                              aria-pressed={checked}
                              className={`flex items-start gap-3 border p-3.5 text-left transition-colors ${
                                checked
                                  ? "border-[var(--royal-primary)] bg-[var(--royal-secondary)]/18"
                                  : "border-[var(--royal-accent)]/35 bg-white/55 hover:border-[var(--royal-accent)]"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                                  checked
                                    ? "border-[var(--royal-primary)] bg-[var(--royal-primary)] text-[var(--royal-bg)]"
                                    : "border-[var(--royal-accent)]/60 bg-white"
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                              <span>
                                <span className="block text-sm font-medium text-[var(--royal-text)]">
                                  {fn.name}
                                </span>
                                <span className="block text-xs text-[var(--royal-text)]/65">
                                  {formatWeddingDate(fn.date, { shortMonth: true })} ·{" "}
                                  {fn.time}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.selectedFunctions && (
                        <p className="mt-1.5 text-xs text-[#9B1C31]">
                          {errors.selectedFunctions.message}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* Optional Blessings / Note */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-royal-crest text-[11px] tracking-[0.22em] uppercase text-[var(--royal-primary)] mb-2"
                >
                  Blessings or Dietary Notes (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  placeholder="Share your warm wishes for the couple or any travel/dietary preferences..."
                  {...register("message")}
                  className="w-full border border-[var(--royal-accent)]/45 bg-white/75 px-4 py-3 text-sm sm:text-base text-[var(--royal-text)] placeholder:text-[var(--royal-text)]/40 focus:border-[var(--royal-primary)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#9B1C31]">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="border border-[#9B1C31]/40 bg-[#9B1C31]/10 px-4 py-3 text-xs sm:text-sm text-[#7B1124]"
                >
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2.5 border border-[var(--royal-primary)] bg-[var(--royal-primary)] px-6 py-4 font-royal-crest text-xs tracking-[0.24em] uppercase text-[var(--royal-bg)] transition-colors hover:bg-[#4F1526] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal-primary)]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Preparing Confirmation...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Confirm RSVP
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
