import { ArrowRight, Check } from "lucide-react";
import { PlanPreview } from "./plan-preview";

const reassurances = [
  "Beginner level workouts",
  "15–25 minute sessions",
  "Editable weekly schedule",
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-28 lg:grid-cols-2 lg:gap-16"
    >
      <div className="flex flex-col items-start animate-rise">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          Fitness and nutrition planner
        </p>

        <h1
          id="hero-title"
          className="mt-6 text-5xl font-semibold leading-none tracking-tighter text-foreground text-balance sm:text-6xl lg:text-7xl"
        >
          Weekly workout plans{" "}
          <span className="text-sage">and meal ideas.</span>
        </h1>

        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
          Goodform builds a personalized weekly schedule of strength, cardio,
          and mobility sessions, plus meal suggestions based on your dietary
          preferences.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#get-started"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            Create your plan
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            See how it works
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          {reassurances.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Check aria-hidden="true" className="size-4 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative animate-rise [animation-delay:150ms]">
        <div
          aria-hidden="true"
          className="absolute -inset-4 -z-10 rotate-2 rounded-[2rem] bg-muted md:-inset-6"
        />
        <PlanPreview />
      </div>
    </section>
  );
}
