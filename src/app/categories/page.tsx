import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse all sixteen Web3 categories.",
};

export default function CategoriesPage() {
  return (
    <PagePlaceholder
      phase="Coming soon"
      title="Browse categories"
      description="A dedicated, filterable categories experience is on its way."
    />
  );
}
