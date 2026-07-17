import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Category } from "@/types";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  category: Category;
  count?: number;
  className?: string;
}

export function CategoryCard({ category, count, className }: CategoryCardProps) {
  const { name, description, icon: Icon, accent, slug } = category;

  return (
    <Link href={`/categories/${slug}`} className="group block">
      <Card
        className={cn(
          "h-full gap-0 px-5 shadow-soft [--card-spacing:--spacing(5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card",
          className,
        )}
      >
        <div className="flex items-start justify-between">
          <span
            className="flex size-11 items-center justify-center rounded-xl"
            style={{
              backgroundColor: `${accent}14`,
              color: accent,
            }}
          >
            <Icon className="size-5" strokeWidth={2} />
          </span>
          <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <h3 className="mt-4 font-semibold text-foreground">{name}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        {typeof count === "number" && (
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {count} {count === 1 ? "tool" : "tools"}
          </p>
        )}
      </Card>
    </Link>
  );
}
