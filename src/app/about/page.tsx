import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what ChainForge is and who it's for.",
};

export default function AboutPage() {
  return (
    <PagePlaceholder
      phase="Coming soon"
      title="About ChainForge"
      description="The story behind the directory and how tools get curated."
    />
  );
}
