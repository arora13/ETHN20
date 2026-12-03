"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { transitionType } from "@/content/site";

type AppLinkProps = React.ComponentProps<typeof Link>;

export function AppLink({ href, transitionTypes, ...props }: AppLinkProps) {
  const pathname = usePathname();
  const target = typeof href === "string" ? href : (href.pathname ?? "");
  const path = target.split(/[?#]/)[0] || "/";

  return (
    <Link
      href={href}
      transitionTypes={transitionTypes ?? [transitionType(pathname, path)]}
      {...props}
    />
  );
}
