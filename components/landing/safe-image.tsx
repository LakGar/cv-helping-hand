"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Image from "next/image";

type SafeImageProps = {
  src?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  fallback: ReactNode;
};

export function SafeImage({
  src,
  alt,
  width,
  height,
  className,
  priority,
  fallback,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    return <>{fallback}</>;
  }

  return (
    <Image
      src={src!}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      onError={() => setHasError(true)}
    />
  );
}
