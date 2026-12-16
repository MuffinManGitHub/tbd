import {
  CalendarDays,
  ClipboardCheck,
  Dumbbell,
  LineChart,
  Salad,
  SlidersHorizontal,
} from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Workout plans",
    description:
      "Strength, low-impact cardio, and mobility sessions with step-by-step exercise instructions.",
  },
  {
    icon: Salad,
    title: "Meal suggestions",
    description:
      "Weekly meal ideas filtered by dietary preferences such as vegetarian, dairy-free, or high-protein.",
  },
  {
    icon: CalendarDays,
    title: "Weekly scheduling",
    description:
      "Choose which days you train and how long each session lasts. Sessions range from 15 to 25 minutes.",
  },
  {
    icon: ClipboardCheck,
    title: "Session tracking",
    description:
      "Mark workouts complete and see how many sessions are finished for the current week.",
  },
  {
    icon: LineChart,
    title: "Check-ins",
    description:
      "Log how each week went. Your responses are used to adjust the difficulty of the next plan.",
  },
  {
    icon: SlidersHorizontal,
    title: "Editable preferences",
    description:
      "Update goals, schedule, and food preferences at any time. Changes apply to the following week.",
  },
];

export function WhatsIncluded() {
  return (
    <section
      id="whats-included"
      aria-labelledby="included-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-accent">Features</p>
          <h2
            id="included-title"
            className="mt-3 text-4xl font-semibold tracking-tight text-foreground text-balance md:text-5xl"
          >
            What Goodform includes
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
          Training, nutrition, and progress tracking in one weekly plan.
        </p>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="group flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 transition-shadow hover:shadow-[0_20px_50px_-24px_rgba(36,53,43,0.25)]"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-muted text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
