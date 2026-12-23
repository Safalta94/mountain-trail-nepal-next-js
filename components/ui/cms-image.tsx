"use client";

import { useState, type CSSProperties } from "react";
import Image, { type ImageProps } from "next/image";

const FALLBACK_IMAGE = "/images/logo.png";

const FALLBACK_STYLE: CSSProperties = {
  objectFit: "contain",
  padding: "10%",
  backgroundColor: "#f4f4f5",
};

type CmsImageProps = Omit<ImageProps, "src"> & {
  src: string | false | null | undefined;
};

export function CmsImage({ src, alt, style, ...props }: CmsImageProps) {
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
      alt=""
      {...props}
      style={{ ...style, ...FALLBACK_STYLE }}
    />
  );
}
