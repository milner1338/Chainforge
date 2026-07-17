import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ToolWithCategory } from "@/types";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ToolCard } from "@/components/shared/tool-card";

interface ToolShowcaseProps {
  eyebrow: string;
  title: string;
  description: string;
  tools: ToolWithCategory[];
  icon?: LucideIcon;
  viewAllHref?: string;
  /** Use the card background for visual rhythm between sections. */
  muted?: boolean;
}

export function ToolShowcase({
  eyebrow,
  title,
  description,
  tools,
  icon: Icon,
  viewAllHref = "/explore",
  muted = false,
}: ToolShowcaseProps) {
  if (tools.length === 0) return null;

  return (
    <section
      className={cn("py-20", muted && "border-y border-border bg-card")}
    >
      <Container className="flex flex-col gap-10">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-3">
              {Icon && (
                <span className="mt-0.5 flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>
              )}
              <SectionHeading
                eyebrow={eyebrow}
                title={title}
                description={description}
              />
            </div>
            <Button asChild variant="ghost" className="self-start sm:self-auto">
              <Link href={viewAllHref}>
                View all
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, index) => (
            <Reveal key={tool.id} delay={Math.min(index * 0.04, 0.3)}>
              <ToolCard tool={tool} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
