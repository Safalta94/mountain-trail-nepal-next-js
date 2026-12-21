"use client";

import { useState, type CSSProperties } from "react";
import Image, { type ImageProps } from "next/image";

/** Shown when WordPress sends no image, or its image fails to load. */
export const FALLBACK_IMAGE = "/images/logo.png";

/** The logo is not a photo: show it whole and centered instead of cropped. */
const FALLBACK_STYLE: CSSProperties = {
  objectFit: "contain",
  padding: "10%",
  backgroundColor: "#f4f4f5",
};

type CmsImageProps = Omit<ImageProps, "src"> & {
  src: string | false | null | undefined;
};

/** A CMS image, or the fallback image when it is missing or broken. */
export function CmsImage({ src, alt, style, ...props }: CmsImageProps) {
  // The src that failed to load: a new src gets a fresh try
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (src && src !== failedSrc) {
    return (
      <Image
        src={src}
        alt={alt}
        style={style}
        {...props}
        onError={() => setFailedSrc(src)}
      />
    );
  }

  return (
    <Image
      src={FALLBACK_IMAGE}
      // The fallback does not show what the alt text describes
      alt=""
      {...props}
      style={{ ...style, ...FALLBACK_STYLE }}
    />
  );
}
