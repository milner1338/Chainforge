import { Clock, Flame, TrendingUp } from "lucide-react";

import {
  getTrendingTools,
  getLatestTools,
  getPopularTools,
} from "@/lib/directory";
import { Hero } from "@/features/landing/hero";
import { FeaturedCategories } from "@/features/landing/featured-categories";
import { ToolShowcase } from "@/features/landing/tool-showcase";
import { Newsletter } from "@/features/landing/newsletter";

export default function HomePage() {
  const trending = getTrendingTools(4);
  const latest = getLatestTools(4);
  const popular = getPopularTools(8);

  return (
    <>
      <Hero />

      <ToolShowcase
        eyebrow="Trending"
        title="Trending this week"
        description="The tools the community is talking about right now."
        icon={TrendingUp}
        tools={trending}
      />

      <FeaturedCategories />

      <ToolShowcase
        eyebrow="Fresh"
        title="Latest additions"
        description="Recently added tools, freshly reviewed and curated."
        icon={Clock}
        tools={latest}
        muted
      />

      <ToolShowcase
        eyebrow="Popular"
        title="Most popular tools"
        description="The essentials — battle-tested favorites across Web3."
        icon={Flame}
        tools={popular}
      />

      <Newsletter />
    </>
  );
}
