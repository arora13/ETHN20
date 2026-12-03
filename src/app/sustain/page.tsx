import type { Metadata } from "next";
import { LedgerRow } from "@/components/ledger-row";
import { PageTransition } from "@/components/page-transition";
import { sustain } from "@/content/site";

export const metadata: Metadata = {
  title: sustain.title,
  description: sustain.kicker,
};

export default function SustainPage() {
  return (
    <PageTransition>
      <div>
        <header className="bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <p className="font-mono text-xs tracking-[0.22em] text-flare-bright uppercase">
              {sustain.index}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] tracking-[-0.035em] text-balance">
              Call to <span className="font-light italic">action.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80 md:text-xl">
              {sustain.kicker}
            </p>
          </div>
        </header>

        {sustain.groups.map((group) => (
          <section
            key={group.title ?? group.links[0]?.name}
            aria-labelledby={group.title ? group.title : undefined}
            className="border-b border-border"
          >
            {group.title ? (
              <div className="mx-auto max-w-6xl px-6 pt-14 pb-6 md:px-10 md:pt-16">
                <h2
                  id={group.title}
                  className="max-w-3xl font-display text-4xl tracking-tight text-balance md:text-5xl"
                >
                  {group.title}
                </h2>
              </div>
            ) : null}
            <div className="border-t border-border">
              {group.links.map((link, index) => (
                <LedgerRow
                  key={link.href}
                  href={link.href}
                  index={String(index + 1).padStart(2, "0")}
                  title={link.name}
                  compact
                  external
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageTransition>
  );
}
