import {
  Wallet,
  ArrowLeftRight,
  Waypoints,
  Rocket,
  BarChart3,
  PieChart,
  Server,
  Telescope,
  Code2,
  ShieldCheck,
  Sparkles,
  Image,
  Gamepad2,
  Landmark,
  Dog,
  GraduationCap,
} from "lucide-react";

import type { Category } from "@/types";

/**
 * The full category taxonomy for ChainForge. Order here is the canonical
 * display order used on the Categories page and in filters.
 */
export const categories: Category[] = [
  {
    id: "wallet",
    slug: "wallet",
    name: "Wallets",
    description: "Self-custody and smart wallets to store and manage assets.",
    icon: Wallet,
    accent: "#2563eb",
  },
  {
    id: "dex",
    slug: "dex",
    name: "DEX",
    description: "Decentralized exchanges for swapping tokens on-chain.",
    icon: ArrowLeftRight,
    accent: "#10b981",
  },
  {
    id: "bridge",
    slug: "bridge",
    name: "Bridges",
    description: "Move assets and messages securely across chains.",
    icon: Waypoints,
    accent: "#8b5cf6",
  },
  {
    id: "launchpad",
    slug: "launchpad",
    name: "Launchpads",
    description: "Discover and participate in new token launches.",
    icon: Rocket,
    accent: "#f59e0b",
  },
  {
    id: "analytics",
    slug: "analytics",
    name: "Analytics",
    description: "On-chain dashboards, metrics and market intelligence.",
    icon: BarChart3,
    accent: "#0ea5e9",
  },
  {
    id: "portfolio",
    slug: "portfolio",
    name: "Portfolio",
    description: "Track balances, P&L and positions across wallets.",
    icon: PieChart,
    accent: "#ec4899",
  },
  {
    id: "infrastructure",
    slug: "infrastructure",
    name: "Infrastructure",
    description: "RPCs, nodes and the plumbing that powers Web3 apps.",
    icon: Server,
    accent: "#6366f1",
  },
  {
    id: "explorer",
    slug: "explorer",
    name: "Explorers",
    description: "Inspect transactions, blocks, contracts and addresses.",
    icon: Telescope,
    accent: "#14b8a6",
  },
  {
    id: "developer",
    slug: "developer",
    name: "Developer",
    description: "SDKs, frameworks and tooling for building on-chain.",
    icon: Code2,
    accent: "#2563eb",
  },
  {
    id: "security",
    slug: "security",
    name: "Security",
    description: "Audits, monitoring and wallet protection services.",
    icon: ShieldCheck,
    accent: "#10b981",
  },
  {
    id: "ai",
    slug: "ai",
    name: "AI",
    description: "AI copilots and agents for trading, research and building.",
    icon: Sparkles,
    accent: "#8b5cf6",
  },
  {
    id: "nft",
    slug: "nft",
    name: "NFT",
    description: "Marketplaces, tooling and analytics for digital collectibles.",
    icon: Image,
    accent: "#f43f5e",
  },
  {
    id: "gaming",
    slug: "gaming",
    name: "Gaming",
    description: "On-chain games and the platforms that power them.",
    icon: Gamepad2,
    accent: "#f59e0b",
  },
  {
    id: "defi",
    slug: "defi",
    name: "DeFi",
    description: "Lending, yield, staking and derivatives protocols.",
    icon: Landmark,
    accent: "#0ea5e9",
  },
  {
    id: "memecoin",
    slug: "memecoin",
    name: "Memecoin",
    description: "Trackers, launchers and tooling for the memecoin economy.",
    icon: Dog,
    accent: "#eab308",
  },
  {
    id: "education",
    slug: "education",
    name: "Education",
    description: "Guides, courses and resources to learn Web3.",
    icon: GraduationCap,
    accent: "#6366f1",
  },
];

export const categoryById = new Map(categories.map((c) => [c.id, c]));

export function getCategory(id: string): Category | undefined {
  return categoryById.get(id as Category["id"]);
}
