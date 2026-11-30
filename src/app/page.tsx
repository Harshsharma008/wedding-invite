import fs from "node:fs";
import path from "node:path";
import { weddingConfig } from "@/config/wedding";
import { WeddingExperience } from "@/components/invitation/WeddingExperience";

function checkAudioAssetExists(musicPath?: string): boolean {
  if (!musicPath?.trim()) return false;
  if (/^https?:\/\//i.test(musicPath)) return true;
  const cleanRel = musicPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", cleanRel);
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const hasAudioAsset = checkAudioAssetExists(weddingConfig.media.backgroundMusic);

  return (
    <WeddingExperience config={weddingConfig} hasAudioAsset={hasAudioAsset} />
  );
}
