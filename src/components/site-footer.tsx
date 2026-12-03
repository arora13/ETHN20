"use client";

import { usePathname } from "next/navigation";
import { AppLink } from "@/components/app-link";
import { navItems, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer className="border-t border-border" style={{ viewTransitionName: "site-footer" }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="font-display text-2xl tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.course}. {site.topic}.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground",
                pathname === item.href && "font-medium text-foreground",
              )}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
