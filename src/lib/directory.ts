import toolsJson from "@/data/tools.json";
import { categories, getCategory } from "@/data/categories";
import type { Category, Tool, ToolWithCategory } from "@/types";

/**
 * Central data-access layer for the directory.
 *
 * All reads go through the functions below. Today they operate on a bundled
 * JSON file; migrating to a database later only requires reimplementing these
 * functions (ideally async) without touching the UI.
 */

const tools = toolsJson as Tool[];

function withCategory(tool: Tool): ToolWithCategory {
  const category = getCategory(tool.categoryId);
  if (!category) {
    throw new Error(
      `Tool "${tool.slug}" references unknown category "${tool.categoryId}".`,
    );
  }
  return { ...tool, category };
}

export function getAllTools(): ToolWithCategory[] {
  return tools.map(withCategory);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getToolBySlug(slug: string): ToolWithCategory | undefined {
  const tool = tools.find((t) => t.slug === slug);
  return tool ? withCategory(tool) : undefined;
}

export function getToolsByCategory(categoryId: string): ToolWithCategory[] {
  return getAllTools().filter((t) => t.categoryId === categoryId);
}

export function getFeaturedTools(limit?: number): ToolWithCategory[] {
  const list = getAllTools().filter((t) => t.featured);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getTrendingTools(limit?: number): ToolWithCategory[] {
  const list = getAllTools()
    .filter((t) => t.trending)
    .sort((a, b) => b.popularity - a.popularity);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getPopularTools(limit?: number): ToolWithCategory[] {
  const list = getAllTools().sort((a, b) => b.popularity - a.popularity);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getLatestTools(limit?: number): ToolWithCategory[] {
  const list = getAllTools().sort(
    (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime(),
  );
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getRelatedTools(
  slug: string,
  limit = 3,
): ToolWithCategory[] {
  const tool = getToolBySlug(slug);
  if (!tool) return [];
  return getAllTools()
    .filter((t) => t.slug !== slug && t.categoryId === tool.categoryId)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function countToolsByCategory(): Record<string, number> {
  return tools.reduce<Record<string, number>>((acc, tool) => {
    acc[tool.categoryId] = (acc[tool.categoryId] ?? 0) + 1;
    return acc;
  }, {});
}
