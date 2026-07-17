import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ToolWithCategory } from "@/types";
import { formatPricing } from "@/utils/format";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ToolLogo } from "@/components/shared/tool-logo";

interface ToolCardProps {
  tool: ToolWithCategory;
  className?: string;
}

const pricingVariant = {
  free: "secondary",
  "open-source": "secondary",
  freemium: "outline",
  paid: "outline",
} as const;

export function ToolCard({ tool, className }: ToolCardProps) {
  const { name, tagline, logo, slug, pricing, chains, category } = tool;

  return (
    <Link href={`/tools/${slug}`} className="group block h-full">
      <Card
        className={cn(
          "h-full gap-0 px-5 shadow-soft [--card-spacing:--spacing(5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <ToolLogo src={logo} alt={`${name} logo`} />
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <h3 className="font-semibold text-foreground">{name}</h3>
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {tagline}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <Badge variant="outline" className="gap-1">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: category.accent }}
            />
            {category.name}
          </Badge>
          <Badge variant={pricingVariant[pricing]}>
            {formatPricing(pricing)}
          </Badge>
          {chains.length > 0 && (
            <span className="ml-auto text-xs text-muted-foreground">
              {chains.length} {chains.length === 1 ? "chain" : "chains"}
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}
