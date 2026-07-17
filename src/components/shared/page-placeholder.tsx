import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

interface PagePlaceholderProps {
  title: string;
  description: string;
  /** Which build phase this page is scheduled for. */
  phase: string;
}

/**
 * Intentional empty-state for routes that are wired up but implemented in a
 * later build phase. Keeps navigation functional without shipping half-built
 * pages.
 */
export function PagePlaceholder({
  title,
  description,
  phase,
}: PagePlaceholderProps) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Construction className="size-6" />
      </span>
      <p className="mt-6 text-sm font-semibold text-primary">{phase}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
      <Button asChild variant="outline" className="mt-8">
        <Link href="/">
          <ArrowLeft className="size-4" />
          Back home
        </Link>
      </Button>
    </Container>
  );
}
