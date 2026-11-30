import type { WeddingConfig } from "@/types/wedding";

export interface RsvpSubmissionPayload {
  guestName: string;
  attending: "yes" | "no";
  guestCount: number;
  selectedFunctions: string[];
  message?: string;
}

/**
 * Generates a formatted WhatsApp click-to-chat URL containing the guest's RSVP details.
 */
export function buildWhatsappRsvpUrl(
  config: WeddingConfig,
  payload: RsvpSubmissionPayload
): string {
  const cleanPhone = config.rsvp.whatsappNumber.replace(/[^\d]/g, "");
  const coupleTitle = `${config.couple.groom} & ${config.couple.bride}`;

  const selectedFunctionNames = config.functions
    .filter((fn) => payload.selectedFunctions.includes(fn.id))
    .map((fn) => fn.name);

  const lines: string[] = [
    `*Royal Wedding RSVP — ${coupleTitle}*`,
    ``,
    `*Guest Name:* ${payload.guestName}`,
    `*Attendance:* ${
      payload.attending === "yes"
        ? "Joyfully Accepts"
        : "Regretfully Unable to Attend"
    }`,
  ];

  if (payload.attending === "yes") {
    lines.push(`*Number of Guests:* ${payload.guestCount}`);
    if (selectedFunctionNames.length > 0) {
      lines.push(`*Ceremonies Attending:* ${selectedFunctionNames.join(", ")}`);
    }
  }

  if (payload.message?.trim()) {
    lines.push(`*Blessings & Note:* ${payload.message.trim()}`);
  }

  if (config.couple.hashtag) {
    lines.push(``, config.couple.hashtag);
  }

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}
