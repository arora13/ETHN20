import { ViewTransition } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AppLink } from "@/components/app-link";
import { cn } from "@/lib/utils";

type LedgerRowProps = {
  href: string;
  index: string;
  title: string;
  detail?: string;
  meta?: string;
  compact?: boolean;
  external?: boolean;
  transitionName?: string;
};

export function LedgerRow({
  href,
  index,
  title,
  detail,
  meta,
  external = false,
  transitionName,
  compact = false,
}: LedgerRowProps) {
  const className = cn(
    "group block border-b border-border transition-colors duration-500 ease-out",
    "hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper",
  );

  const inner = (
    <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-6 py-8 md:px-10 md:py-11">
      <div className="flex min-w-0 items-start gap-5 md:gap-8">
        <span className="pt-2 font-mono text-xs tracking-[0.18em] text-flare group-hover:text-flare-bright group-focus-visible:text-flare-bright">
          {index}
        </span>
        <div className="min-w-0">
          {transitionName ? (
            <ViewTransition name={transitionName} share="morph" default="none">
              <h2
                className={cn(
                  "font-display leading-none tracking-tight text-balance",
                  compact ? "text-2xl md:text-4xl" : "text-[2rem] md:text-5xl",
                )}
              >
                {title}
              </h2>
            </ViewTransition>
          ) : (
            <h2
              className={cn(
                "font-display leading-none tracking-tight text-balance",
                compact ? "text-2xl md:text-4xl" : "text-[2rem] md:text-5xl",
              )}
            >
              {title}
            </h2>
          )}
          {detail ? (
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground group-hover:text-paper/70 group-focus-visible:text-paper/70 md:text-base">
              {detail}
            </p>
          ) : null}
        </div>
      </div>
      <span className="flex shrink-0 items-center gap-2 pb-1 font-mono text-[11px] tracking-[0.16em] uppercase">
        {meta}
        {external ? (
          <ArrowUpRight className="size-4" aria-hidden />
        ) : (
          <ArrowRight
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            aria-hidden
          />
        )}
      </span>
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {inner}
      </a>
    );
  }

  return (
    <AppLink href={href} className={className}>
      {inner}
    </AppLink>
  );
}
