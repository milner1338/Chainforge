import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = {
  title: "Explore",
  description: "Search, filter and browse the full ChainForge directory.",
};

export default function ExplorePage() {
  return (
    <PagePlaceholder
      phase="Coming in Phase 3"
      title="Explore the directory"
      description="Powerful search and filtering across every Web3 tool is on its way."
    />
  );
}
