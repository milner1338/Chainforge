import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getAllCategories, countToolsByCategory } from "@/lib/directory";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CategoryCard } from "@/components/shared/category-card";

export function FeaturedCategories() {
  const categories = getAllCategories().slice(0, 8);
  const counts = countToolsByCategory();

  return (
    <section className="py-20">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Categories"
              title="Explore by category"
              description="Browse the entire Web3 stack, neatly organized into focused categories."
            />
            <Button asChild variant="ghost" className="self-start sm:self-auto">
              <Link href="/categories">
                View all
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={Math.min(index * 0.04, 0.3)}>
              <CategoryCard
                category={category}
                count={counts[category.id] ?? 0}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
