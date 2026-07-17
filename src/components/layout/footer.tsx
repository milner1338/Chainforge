import Link from "next/link";

import { footerNav, siteConfig } from "@/lib/site-config";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import {
  DiscordIcon,
  GitHubIcon,
  XIcon,
} from "@/components/shared/brand-icons";

const socials = [
  { label: "X", href: siteConfig.socials.twitter, Icon: XIcon },
  { label: "GitHub", href: siteConfig.socials.github, Icon: GitHubIcon },
  { label: "Discord", href: siteConfig.socials.discord, Icon: DiscordIcon },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Built for the Web3 community.
          </p>
        </div>
      </Container>
    </footer>
  );
}
