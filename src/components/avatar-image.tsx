"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function AvatarImage({
  src,
  alt,
  fallback,
  className,
  size = 40,
}: {
  src?: string | null;
  alt: string;
  fallback: string;
  className?: string;
  size?: number;
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-stone-100 text-xs font-semibold text-stone-700",
          className
        )}
        style={{ width: size, height: size }}
      >
        {fallback.slice(0, 2)}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      unoptimized
      className={cn("rounded-full object-cover bg-stone-100", className)}
      style={{ width: size, height: size }}
    />
  );
}
