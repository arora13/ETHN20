import { ArrowRight } from "lucide-react";
import { AppLink } from "@/components/app-link";
import { LedgerRow } from "@/components/ledger-row";
import { PageTransition } from "@/components/page-transition";
import { Button } from "@/components/ui/button";
import { sections, site, sustain } from "@/content/site";

export default function Home() {
  return (
    <PageTransition>
    <div>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 h-[520px] w-[min(100%,920px)] bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--flare-bright)_28%,transparent),transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pt-16 pb-20 md:grid-cols-12 md:px-10 md:pt-28 md:pb-28">
        <div className="md:col-span-8">
          <p className="enter font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
            {site.course}
          </p>
          <h1 className="enter mt-5 font-display text-[clamp(3.6rem,9vw,7.6rem)] leading-[0.88] tracking-[-0.04em] text-balance [animation-delay:90ms]">
            Economic
            <span className="block">justice,</span>
            <span className="block font-light text-flare-bright italic">measured.</span>
          </h1>
        </div>
        <div className="enter flex flex-col justify-end [animation-delay:180ms] md:col-span-4 md:pb-3">
          <p className="text-lg leading-relaxed text-muted-foreground">
            {site.topic}. Three sections, and a last page for money, sources, and
            what comes next.
          </p>
          <AppLink
            href={`/${sections[0].slug}`}
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium"
          >
            {sections[0].nav}
            <ArrowRight
              className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden
            />
          </AppLink>
        </div>
        </div>
      </section>

      <div className="border-t border-border">
        {sections.map((section) => (
          <LedgerRow
            key={section.slug}
            href={`/${section.slug}`}
            index={section.index}
            title={section.title}
            detail={section.kicker}
            meta="Open"
            transitionName={`section-${section.slug}`}
          />
        ))}
      </div>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-flare-bright uppercase">
              {sustain.index}
            </p>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-[0.95] tracking-tight md:text-6xl">
              Call to <span className="font-light italic">action.</span>
            </h2>
          </div>
          <Button
            nativeButton={false}
            className="h-11 rounded-full bg-paper px-5 text-ink transition-transform duration-300 hover:bg-paper/90 motion-safe:hover:-translate-y-0.5"
            render={<AppLink href="/sustain" />}
          >
            Call to action
          </Button>
        </div>
      </section>
    </div>
    </PageTransition>
  );
}
