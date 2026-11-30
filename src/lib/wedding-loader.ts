import { weddingConfig } from "@/config/wedding";
import type { WeddingConfig } from "@/types/wedding";

/**
 * Registry structured to support multiple invitation slugs such as:
 * /ishaan-weds-ananya, /rahul-weds-priya, /rohan-weds-meera.
 * Currently backed by the single central wedding.ts configuration.
 */
export function getActiveWeddingSlug(config: WeddingConfig = weddingConfig): string {
  if (config.seo?.slug) return config.seo.slug;
  const groom = config.couple.groom.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const bride = config.couple.bride.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `${groom}-weds-${bride}`;
}

export function getWeddingRegistry(): Record<string, WeddingConfig> {
  const activeSlug = getActiveWeddingSlug(weddingConfig);
  return {
    [activeSlug]: weddingConfig,
  };
}

export function getWeddingBySlug(slug: string): WeddingConfig | null {
  const registry = getWeddingRegistry();
  return registry[slug.toLowerCase()] ?? null;
}

export function getAllWeddingSlugs(): string[] {
  return Object.keys(getWeddingRegistry());
}
