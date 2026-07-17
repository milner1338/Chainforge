import Link from "next/link";
import { Hexagon } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  className?: string;
  /** Hide the wordmark and show only the mark (useful in tight spaces). */
  iconOnly?: boolean;
}

export function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "group inline-flex items-center gap-2 font-semibold tracking-tight",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft transition-transform duration-200 group-hover:-rotate-6">
        <Hexagon className="size-5" strokeWidth={2.25} />
      </span>
      {!iconOnly && (
        <span className="text-lg text-foreground">{siteConfig.name}</span>
      )}
    </Link>
  );
}
