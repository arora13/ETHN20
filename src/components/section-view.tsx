import Image from "next/image";
import { ViewTransition } from "react";
import { AppLink } from "@/components/app-link";
import { Button } from "@/components/ui/button";
import { neighbors, type Section, type SectionImage } from "@/content/site";

function EssayFigure({ image }: { image: SectionImage }) {
  return (
    <figure className="mt-8 max-w-4xl overflow-hidden border border-border bg-secondary">
      {image.fit === "contain" ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={900}
          className="h-auto w-full object-contain"
          sizes="(min-width: 768px) 56rem, 100vw"
        />
      ) : (
        <div className="relative aspect-[4/3] sm:aspect-[16/9]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 56rem, 100vw"
          />
        </div>
      )}
    </figure>
  );
}

export function SectionView({ section }: { section: Section }) {
  const { previous, next } = neighbors(section.slug);
  const essay = Boolean(section.essay?.length || section.parts?.length);

  return (
    <article>
      <header className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16">
        <p className="enter font-mono text-xs tracking-[0.22em] text-flare uppercase">
          {section.index} / 03
        </p>
        <ViewTransition name={`section-${section.slug}`} share="morph" default="none">
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] tracking-[-0.035em]">
            {section.title.includes(" / ") ? (
              <>
                {section.title.split(" / ")[0]}{" "}
                <span className="text-flare-bright">/</span>
                <span className="block">{section.title.split(" / ")[1]}</span>
              </>
            ) : (
              section.title
            )}
          </h1>
        </ViewTransition>
        {essay ? null : (
          <p className="enter mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl [animation-delay:80ms]">
            {section.kicker}
          </p>
        )}
        {section.subsections?.length ? (
          <nav aria-label="Subsections" className="mt-10 flex flex-wrap gap-2">
            {section.subsections.map((subsection) => (
              <Button
                key={subsection.id}
                variant="outline"
                nativeButton={false}
                render={<a href={`#${subsection.id}`} />}
              >
                {subsection.title}
              </Button>
            ))}
          </nav>
        ) : null}
      </header>

      {essay ? (
        <div className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
            {section.parts?.length ? (
              <div className="space-y-16">
                {section.parts.map((part, partIndex) => (
                  <section key={part.title} aria-labelledby={`part-${partIndex}`}>
                    <h2
                      id={`part-${partIndex}`}
                      className="max-w-[68ch] font-display text-4xl tracking-tight text-balance md:text-5xl"
                    >
                      {part.title}
                    </h2>
                    <div className="mt-8 max-w-[68ch] space-y-8">
                      {part.paragraphs.map((paragraph, index) => (
                        <p
                          key={paragraph.slice(0, 32)}
                          className="essay-line text-lg leading-relaxed md:text-xl"
                          style={{ animationDelay: `${(partIndex + index) * 70}ms` }}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {part.image ? <EssayFigure image={part.image} /> : null}
                  </section>
                ))}
              </div>
            ) : (
              <div className="space-y-12">
                {section.essay?.map((paragraph, index) => {
                  const image = section.images?.[index];
                  return (
                    <div key={paragraph.slice(0, 32)}>
                      <p
                        className="essay-line max-w-[68ch] text-lg leading-relaxed md:text-xl"
                        style={{ animationDelay: `${index * 70}ms` }}
                      >
                        {paragraph}
                      </p>
                      {image ? <EssayFigure image={image} /> : null}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {section.sources?.length ? (
            <section className="border-t border-border" aria-labelledby="sources-heading">
              <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-16">
                <h2
                  id="sources-heading"
                  className="font-display text-4xl tracking-tight md:text-5xl"
                >
                  Sources
                </h2>
                <ol className="mt-10 max-w-3xl">
                  {section.sources.map((source, index) => (
                    <li
                      key={source.href ?? source.title}
                      className="grid gap-3 border-t border-border py-6 md:grid-cols-12"
                    >
                      <span className="font-mono text-xs tracking-[0.18em] text-flare md:col-span-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-base leading-relaxed md:col-span-11">
                        {source.before}
                        {source.title ? (
                          <cite className="italic">{source.title}</cite>
                        ) : null}
                        {source.after}
                        {source.href ? (
                          <>
                            {" "}
                            <a
                              href={source.href}
                              target="_blank"
                              rel="noreferrer"
                              className="break-all underline decoration-flare/50 underline-offset-4 transition-colors hover:text-flare"
                            >
                              {source.href}
                            </a>
                          </>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          ) : null}
        </div>
      ) : (
        <div className="border-t border-border">
          {section.subsections?.map((subsection, index) => (
            <section
              key={subsection.id}
              id={subsection.id}
              className="scroll-mt-24 border-b border-border"
            >
              <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-12 md:px-10 md:py-16">
                <div className="md:col-span-4">
                  <p className="font-mono text-xs tracking-[0.18em] text-flare">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
                    {subsection.title}
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground">{subsection.kicker}</p>
                </div>
                <div className="space-y-4 md:col-span-7 md:col-start-6">
                  {(subsection.paragraphs.length
                    ? subsection.paragraphs
                    : ["This subsection is open."]
                  ).map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-relaxed md:text-xl">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      <nav
        aria-label="More sections"
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-8 md:px-10"
      >
        <AppLink
          href={previous.href}
          transitionTypes={["nav-back"]}
          className="text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
        >
          ← {previous.label}
        </AppLink>
        <AppLink
          href={next.href}
          transitionTypes={["nav-forward"]}
          className="text-sm font-medium transition-colors duration-300 hover:text-flare"
        >
          {next.label} →
        </AppLink>
      </nav>
    </article>
  );
}
