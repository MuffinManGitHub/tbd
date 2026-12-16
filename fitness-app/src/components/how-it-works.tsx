import { Lock } from "lucide-react";

const steps = [
  {
    title: "Tell us what feels doable",
    description:
      "Your goals, your schedule, your starting point. No tests and no perfect answers.",
  },
  {
    title: "Get a plan that fits",
    description:
      "Beginner-friendly movement and food ideas shaped around your real life.",
  },
  {
    title: "Make it yours as you go",
    description:
      "Check in, make changes, and find a rhythm that feels good to keep.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="scroll-mt-20 border-y border-border bg-muted"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-accent">How it works</p>
          <h2
            id="how-title"
            className="mt-3 text-4xl font-semibold tracking-tight text-foreground text-balance md:text-5xl"
          >
            Small steps.{" "}
            <span className="font-serif font-normal italic text-sage">
              Your kind of progress.
            </span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            We&apos;ll help you find a routine that feels realistic, flexible,
            and yours.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-5 right-[16%] left-[16%] hidden h-px bg-sage/40 md:block"
          />
        <ol className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-col items-start gap-4 rounded-3xl border border-border bg-card p-7 md:items-center md:border-0 md:bg-transparent md:p-0 md:text-center"
            >
              <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground ring-8 ring-muted">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="max-w-xs leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
        </div>

        <p className="mt-14 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <Lock aria-hidden="true" className="size-4 shrink-0 text-accent" />
          Your answers help personalize your suggestions. You can update them
          anytime.
        </p>
      </div>
    </section>
  );
}
