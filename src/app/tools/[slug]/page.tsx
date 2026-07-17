import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllTools, getToolBySlug } from "@/lib/directory";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export function generateStaticParams() {
  return getAllTools().map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool not found" };
  return { title: tool.name, description: tool.tagline };
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  return (
    <PagePlaceholder
      phase="Coming in Phase 4"
      title={tool.name}
      description="The full tool detail page — features, pros & cons, supported chains and related tools — arrives in Phase 4."
    />
  );
}
