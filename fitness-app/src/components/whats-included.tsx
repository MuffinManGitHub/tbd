import { CalendarHeart, Dumbbell, MessageCircleHeart, Salad } from "lucide-react";

const features = [
  {
    icon: Dumbbell,
    title: "Movement that meets you",
    description:
      "Strength, low-impact cardio, and mobility sessions designed for real beginners.",
  },
  {
    icon: Salad,
    title: "Food ideas, not rules",
    description:
      "Simple meal inspiration matched to your preferences—no calorie math required.",
  },
  {
    icon: CalendarHeart,
    title: "Built around your week",
    description:
      "Short sessions that slot into the time you actually have, not the time you wish you had.",
  },
  {
    icon: MessageCircleHeart,
    title: "Gentle check-ins",
    description:
      "Tell us how things are going and your plan adapts. Missed a day? That's okay.",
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
          <p className="text-sm font-medium text-accent">What&apos;s included</p>
          <h2
            id="included-title"
            className="mt-3 text-4xl font-semibold tracking-tight text-foreground text-balance md:text-5xl"
          >
            Everything you need to start—nothing you don&apos;t.
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
          Wellness, without the all-or-nothing. Just the pieces that help a
          healthy habit actually stick.
        </p>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2">
        {features.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="group flex flex-col gap-5 rounded-3xl border border-border bg-card p-7 transition-shadow hover:shadow-[0_20px_50px_-24px_rgba(36,53,43,0.25)] md:p-8"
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
