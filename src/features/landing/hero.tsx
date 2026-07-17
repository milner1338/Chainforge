import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import {
  getAllTools,
  getAllCategories,
  getPopularTools,
} from "@/lib/directory";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { HeroSearch } from "@/features/landing/hero-search";

export function Hero() {
  const toolCount = getAllTools().length;
  const categoryCount = getAllCategories().length;
  const topTools = getPopularTools(4);

  const stats = [
    { value: `${toolCount}+`, label: "Curated tools" },
    { value: categoryCount, label: "Categories" },
    { value: "Weekly", label: "Updates" },
  ];

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-96 bg-[radial-gradient(55%_55%_at_50%_0%,rgba(37,99,235,0.10),transparent_70%)]"
      />
      <Container className="flex flex-col items-center py-20 text-center sm:py-28">
        <Reveal>
          <Link href="/explore">
            <Badge
              variant="secondary"
              className="gap-1.5 rounded-full px-3 py-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Sparkles className="size-3.5 text-primary" />
              The curated Web3 directory
            </Badge>
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Discover the best tools in Web3
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A handpicked directory of wallets, exchanges, analytics, AI tools and
            developer infrastructure — organized so you find the right one in
            seconds.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex w-full justify-center">
          <HeroSearch />
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 px-6 text-base">
              <Link href="/explore">
                Explore all tools
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 px-6 text-base"
            >
              <Link href="/categories">Browse categories</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <dl className="mt-14 flex items-center justify-center gap-10 sm:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {stat.value}
                </dd>
                <span className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </dl>
        </Reveal>

        {topTools.length > 0 && (
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <span className="text-sm text-muted-foreground">
                Trusted picks:
              </span>
              {topTools.map((tool) => (
                <span
                  key={tool.id}
                  className="text-sm font-medium text-foreground/70"
                >
                  {tool.name}
                </span>
              ))}
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
