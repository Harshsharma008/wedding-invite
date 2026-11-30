"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { LotusMandala } from "@/components/ui/RoyalOrnaments";

interface SafeWeddingImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

/**
 * Wrapper around next/image that renders an understated royal crest fallback
 * if an image file is missing or fails to load.
 */
export function SafeWeddingImage({
  fallbackLabel,
  alt,
  className = "",
  ...props
}: SafeWeddingImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !props.src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || "Royal Wedding Illustration"}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#4D1425] via-[#651D32] to-[#2B0B14] p-6 text-center text-[var(--royal-secondary)]"
      >
        <LotusMandala className="h-16 w-16 opacity-75" />
        {fallbackLabel && (
          <p className="mt-3 font-heading italic text-sm text-[#F8F2E9]/85">
            {fallbackLabel}
          </p>
        )}
      </div>
    );
  }

  const isSvg = typeof props.src === "string" && props.src.toLowerCase().endsWith(".svg");

  return (
    <Image
      {...props}
      alt={alt}
      unoptimized={isSvg || props.unoptimized}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
