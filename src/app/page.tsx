import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { getAllCategories, countToolsByCategory } from "@/lib/directory";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CategoryCard } from "@/components/shared/category-card";

export default function HomePage() {
  const categories = getAllCategories();
  const counts = countToolsByCategory();

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-80 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(37,99,235,0.10),transparent_70%)]"
        />
        <Container className="flex flex-col items-center py-24 text-center sm:py-32">
          <Reveal>
            <Badge
              variant="secondary"
              className="gap-1.5 rounded-full px-3 py-1 text-muted-foreground"
            >
              <Sparkles className="size-3.5 text-primary" />
              Foundations ready — Phase 1
            </Badge>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
              Discover the best tools in Web3
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A curated directory of wallets, exchanges, analytics, AI tools and
              developer infrastructure — handpicked and beautifully organized.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6 text-base">
                <Link href="/explore">
                  Explore tools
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
        </Container>
      </section>

      <section className="pb-24">
        <Container className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading
              eyebrow="Categories"
              title="Explore by category"
              description="Sixteen curated categories spanning the entire Web3 stack, from wallets and DEXs to AI and infrastructure."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Reveal key={category.id} delay={Math.min(index * 0.03, 0.3)}>
                <CategoryCard
                  category={category}
                  count={counts[category.id] ?? 0}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
