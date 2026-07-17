export const siteConfig = {
  name: "ChainForge",
  tagline: "The curated Web3 directory",
  description:
    "Discover the best blockchain tools, wallets, exchanges, launchpads, AI tools, analytics platforms and developer resources — handpicked and organized.",
  url: "https://chainforge.app",
  ogImage: "/og.png",
  email: "hello@chainforge.app",
  socials: {
    twitter: "https://twitter.com/chainforge",
    github: "https://github.com/chainforge",
    discord: "https://discord.gg/chainforge",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation shown in the desktop header and mobile drawer. */
export const mainNav: NavItem[] = [
  { label: "Explore", href: "/explore" },
  { label: "Categories", href: "/categories" },
  { label: "Favorites", href: "/favorites" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Explore", href: "/explore" },
      { label: "Categories", href: "/categories" },
      { label: "Favorites", href: "/favorites" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Submit a tool", href: "/contact" },
      { label: "Newsletter", href: "/#newsletter" },
    ],
  },
];
