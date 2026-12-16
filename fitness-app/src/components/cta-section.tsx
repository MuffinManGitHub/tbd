import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section
      id="get-started"
      aria-labelledby="cta-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 md:px-8 md:pb-28"
    >
      <div className="flex flex-col items-center rounded-[2rem] bg-primary px-6 py-16 text-center md:py-20">
        <h2
          id="cta-title"
          className="max-w-2xl text-4xl font-semibold tracking-tight text-primary-foreground text-balance md:text-5xl"
        >
          Ready to start{" "}
          <span className="font-serif font-normal italic text-accent-soft">
            where you are?
          </span>
        </h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-primary-foreground/75 text-pretty">
          Answer a few easy questions and get a first week that feels doable.
        </p>
        <a
          href="#how-it-works"
          className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-card px-6 text-sm font-medium text-primary transition-all hover:-translate-y-0.5 hover:bg-background"
        >
          Let&apos;s find your starting point
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </section>
  );
}
