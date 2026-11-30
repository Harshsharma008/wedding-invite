import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WeddingExperience } from "@/components/invitation/WeddingExperience";
import { formatWeddingDate } from "@/lib/date-utils";
import { getAllWeddingSlugs, getWeddingBySlug } from "@/lib/wedding-loader";

interface WeddingSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllWeddingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WeddingSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getWeddingBySlug(slug);
  if (!config) return {};

  const formattedDate =
    config.wedding.displayDate || formatWeddingDate(config.wedding.date);
  const title = `${config.couple.groom} & ${config.couple.bride} — Royal Wedding Invitation`;
  const description = `${config.families.invitationText}, celebrate the wedding of ${config.couple.groomFullName} and ${config.couple.brideFullName} on ${formattedDate} at ${config.venue.name}.`;
  const ogImage =
    config.seo?.ogImage ||
    config.media.heroImage ||
    "/images/couple-illustration.jpg";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 800 }],
    },
  };
}

function checkAudioAssetExists(musicPath?: string): boolean {
  if (!musicPath?.trim()) return false;
  if (/^https?:\/\//i.test(musicPath)) return true;
  const cleanRel = musicPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", cleanRel));
}

export default async function WeddingSlugPage({ params }: WeddingSlugPageProps) {
  const { slug } = await params;
  const config = getWeddingBySlug(slug);
  if (!config) {
    notFound();
  }

  const hasAudioAsset = checkAudioAssetExists(config.media.backgroundMusic);

  return <WeddingExperience config={config} hasAudioAsset={hasAudioAsset} />;
}
