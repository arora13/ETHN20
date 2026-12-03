"use client";

import { usePathname } from "next/navigation";
import { AppLink } from "@/components/app-link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { navItems, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header
      className="sticky top-0 z-50 border-b border-border bg-background"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <AppLink href="/" className="group flex items-center gap-2">
          <span className="font-display text-xl tracking-tight">{site.name}</span>
          <span
            aria-hidden
            className="size-1.5 rounded-full bg-flare-bright transition-transform group-hover:scale-125"
          />
        </AppLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <AppLink
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground",
                  active && "bg-ink text-paper hover:text-paper",
                )}
              >
                <span className="mr-1.5 font-mono text-[10px] tracking-[0.16em]">
                  {item.index}
                </span>
                {item.label}
              </AppLink>
            );
          })}
        </nav>

        <Button
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? <X /> : <Menu />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </Button>
      </div>
    </header>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex min-h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-background px-6 py-8 md:hidden"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <AppLink
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="flex items-baseline gap-4 border-b border-border py-4"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-flare">
                  {item.index}
                </span>
                <span
                  className={cn(
                    "font-display text-4xl tracking-tight",
                    active && "italic",
                  )}
                >
                  {item.label}
                </span>
              </AppLink>
            );
          })}
        </nav>
      ) : null}
    </>
  );
}
