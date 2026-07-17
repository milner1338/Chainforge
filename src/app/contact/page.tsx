import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch or submit a tool.",
};

export default function ContactPage() {
  return (
    <PagePlaceholder
      phase="Coming soon"
      title="Contact us"
      description="Reach out, share feedback, or submit a tool for review."
    />
  );
}
