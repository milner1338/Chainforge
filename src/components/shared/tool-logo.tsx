import Image from "next/image";

import { cn } from "@/lib/utils";

interface ToolLogoProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

/**
 * Renders a tool logo. Local assets (served from /public) go through
 * next/image; remote URLs fall back to a plain img so we don't need to
 * whitelist arbitrary hosts.
 */
export function ToolLogo({ src, alt, size = 44, className }: ToolLogoProps) {
  const isLocal = src.startsWith("/");
  const classes = cn(
    "rounded-xl border border-border bg-card object-contain p-1.5",
    className,
  );

  if (isLocal) {
    return (
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={classes}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      className={classes}
    />
  );
}
