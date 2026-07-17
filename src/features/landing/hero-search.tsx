"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";

/**
 * Hero search box. Routes the query to the Explore page so search is powered
 * by a single source of truth once Explore ships.
 */
export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore");
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className="flex w-full max-w-xl items-center gap-2 rounded-2xl border border-border bg-card p-1.5 shadow-card focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/10"
    >
      <Search className="ml-2.5 size-5 shrink-0 text-muted-foreground" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search wallets, DEXs, analytics…"
        aria-label="Search tools"
        className="h-10 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
      />
      <Button type="submit" size="lg" className="h-10 px-5">
        Search
      </Button>
    </form>
  );
}
