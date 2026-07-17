import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your saved tools, kept in one place.",
};

export default function FavoritesPage() {
  return (
    <PagePlaceholder
      phase="Coming in Phase 4"
      title="Your favorites"
      description="Save tools you love and revisit them anytime — landing in Phase 4."
    />
  );
}
