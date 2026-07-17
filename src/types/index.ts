import type { LucideIcon } from "lucide-react";

/**
 * Canonical category identifiers for the directory.
 * Kept as a const tuple so we get a strict union type for free and can
 * validate tool data at compile time.
 */
export const CATEGORY_IDS = [
  "wallet",
  "dex",
  "bridge",
  "launchpad",
  "analytics",
  "portfolio",
  "infrastructure",
  "explorer",
  "developer",
  "security",
  "ai",
  "nft",
  "gaming",
  "defi",
  "memecoin",
  "education",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export type PricingModel = "free" | "freemium" | "paid" | "open-source";

export interface Category {
  id: CategoryId;
  /** URL-safe slug (usually identical to id). */
  slug: string;
  name: string;
  /** One-line description used on category cards and listing headers. */
  description: string;
  icon: LucideIcon;
  /** Tailwind-friendly accent hue used for subtle category theming. */
  accent: string;
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  /** Short tagline shown on cards. */
  tagline: string;
  /** Longer marketing description shown on the detail page. */
  description: string;
  /** Path (in /public) or absolute URL to the tool logo. */
  logo: string;
  website: string;
  categoryId: CategoryId;
  pricing: PricingModel;
  /** Human readable chains, e.g. "Ethereum", "Solana". */
  chains: string[];
  features: string[];
  pros: string[];
  cons: string[];
  tags: string[];
  /** Curation flags used to power Home sections. */
  featured?: boolean;
  trending?: boolean;
  /** Relative popularity score (0-100) used for the "Popular" ranking. */
  popularity: number;
  /** ISO date string used for the "Latest" ranking. */
  addedAt: string;
}

/** A tool joined with its resolved category, convenient for UI components. */
export interface ToolWithCategory extends Tool {
  category: Category;
}
