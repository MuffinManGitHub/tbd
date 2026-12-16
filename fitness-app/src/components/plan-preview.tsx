import { CalendarDays, Check, Clock, Soup } from "lucide-react";

const activities = [
  {
    category: "Strength",
    title: "Foundational strength",
    duration: "25 min",
    done: true,
  },
  {
    category: "Conditioning",
    title: "Low-impact cardio",
    duration: "20 min",
    done: false,
  },
  {
    category: "Recovery",
    title: "Mobility & flexibility",
    duration: "15 min",
    done: false,
  },
];

export function PlanPreview() {
  return (
    <div className="relative">
      <aside
        aria-label="Sample weekly plan preview"
        className="relative w-full rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-20px_rgba(36,53,43,0.18)] md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Your Goodform plan
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              A balanced week
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A realistic place to begin
            </p>
          </div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Sample
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-primary">
              <CalendarDays aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Movement</dt>
              <dd className="text-sm font-semibold text-foreground">
                3 sessions
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-primary">
              <Clock aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Per session</dt>
              <dd className="text-sm font-semibold text-foreground">
                15–25 min
              </dd>
            </div>
          </div>
        </dl>

        <div className="mt-6 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">This week</h3>
          <span className="text-xs text-muted-foreground">1 of 3 done</span>
        </div>
        <div
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Weekly progress"
          aria-valuemin={0}
          aria-valuemax={3}
          aria-valuenow={1}
        >
          <div className="h-full w-1/3 rounded-full bg-primary" />
        </div>

        <ul className="mt-4 flex flex-col divide-y divide-border">
          {activities.map((activity) => (
            <li key={activity.title} className="flex items-center gap-4 py-3.5">
              <span
                aria-hidden="true"
                className={`grid size-8 shrink-0 place-items-center rounded-full border ${
                  activity.done
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-transparent"
                }`}
              >
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-xs font-medium uppercase tracking-wider text-sage">
                  {activity.category}
                </span>
                <span
                  className={`truncate text-sm font-medium ${
                    activity.done
                      ? "text-muted-foreground line-through"
                      : "text-foreground"
                  }`}
                >
                  {activity.title}
                  {activity.done && <span className="sr-only"> (completed)</span>}
                </span>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {activity.duration}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-accent-soft p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card text-accent">
            <Soup aria-hidden="true" className="size-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-wider text-accent">
              Meal inspiration
            </span>
            <span className="text-sm text-foreground">
              Simple ideas matched to your preferences
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
