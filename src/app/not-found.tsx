import { AppLink } from "@/components/app-link";
import { PageTransition } from "@/components/page-transition";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-6 py-28 md:px-10">
        <p className="font-mono text-xs tracking-[0.22em] text-flare uppercase">404</p>
        <h1 className="mt-4 max-w-xl font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
          That page is not on the ledger.
        </h1>
        <Button
          nativeButton={false}
          className="mt-8 h-11 px-5"
          render={<AppLink href="/" transitionTypes={["nav-back"]} />}
        >
          Back home
        </Button>
      </div>
    </PageTransition>
  );
}
