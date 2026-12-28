import Link from "next/link";
import { Suspense } from "react";
import { BrandLogo } from "../../components/brand-logo";
import { SiteFooter } from "../../components/site-footer";
import {
  getEligibleExercises,
  type ExerciseLocation,
  type ExperienceLevel,
  type TrainingGoal,
} from "../../lib/exercise-catalog";
import {
  createWeeklySchedule,
  getWorkoutSessionTitle,
  parsePlanPreferences,
  type PlanSearchParams,
  type WorkoutSplit,
} from "../../lib/plan-preferences";

const goalLabels: Record<TrainingGoal, string> = {
  "build-muscle": "Build muscle",
  "lose-weight": "Lose weight or body fat",
  maintain: "Maintain my physique",
};

const experienceLabels: Record<ExperienceLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const locationLabels: Record<ExerciseLocation, string> = {
  home: "At home",
  gym: "At the gym",
};

const workoutSplitLabels: Record<WorkoutSplit, string> = {
  "full-body": "Full body",
  "upper-lower": "Upper / lower",
  "push-pull-legs": "Push / pull / legs",
  "body-part": "Body-part split",
};

const categoryLabels = {
  strength: "Strength",
  cardio: "Cardio",
  mobility: "Mobility",
} as const;

const timedHoldExerciseIds = new Set([
  "wall-sit",
  "forearm-plank",
  "hollow-body-hold",
  "side-plank",
]);

export default function PlanPage({
  searchParams,
}: {
  searchParams: Promise<PlanSearchParams>;
}) {
  return (
    <>
      <Suspense
        fallback={
          <header className="mx-auto flex w-full max-w-[1090px] items-center justify-between px-5 pt-5 md:px-8 md:pt-6">
            <BrandLogo href="/" />
            <Link
              className="text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
              href="/recommendation"
            >
              <span aria-hidden="true">← </span> Edit your answers
            </Link>
          </header>
        }
      >
        <PlanHeader searchParams={searchParams} />
      </Suspense>
      <main className="min-h-[calc(100vh-13rem)] overflow-x-clip">
        <Suspense
          fallback={
            <section className="mx-auto max-w-6xl px-5 py-14 text-center md:px-8 md:py-20">
              <p className="text-muted-foreground">Loading your plan…</p>
            </section>
          }
        >
          <PlanContent searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function PlanHeader({
  searchParams,
}: {
  searchParams: Promise<PlanSearchParams>;
}) {
  const preferences = parsePlanPreferences(await searchParams);
  let editAnswersHref = "/recommendation";

  if (preferences) {
    const values = new URLSearchParams({
      goal: preferences.goal,
      experience: preferences.experience,
      workoutLocation: preferences.workoutLocation,
      workoutSplit: preferences.workoutSplit,
    });
    editAnswersHref = `/recommendation?${values.toString()}`;
  }

  return (
    <header className="mx-auto flex w-full max-w-[1090px] items-center justify-between px-5 pt-5 md:px-8 md:pt-6">
      <BrandLogo href="/" />
      <Link
        className="text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
        href={editAnswersHref}
      >
        <span aria-hidden="true">← </span> Edit your answers
      </Link>
    </header>
  );
}

async function PlanContent({
  searchParams,
}: {
  searchParams: Promise<PlanSearchParams>;
}) {
  const preferences = parsePlanPreferences(await searchParams);
  const exercises = preferences
    ? getEligibleExercises({
        goal: preferences.goal,
        experience: preferences.experience,
        location: preferences.workoutLocation,
      })
    : [];
  const schedule = preferences
    ? createWeeklySchedule(exercises, preferences.workoutSplit)
    : [];
  const workoutDays = schedule;
  const scheduledExerciseCount = workoutDays.reduce(
    (count, day) => count + day.workout.exercises.length,
    0,
  );
  const dashboardHref = preferences
    ? `/dashboard?${new URLSearchParams({
        goal: preferences.goal,
        experience: preferences.experience,
        workoutLocation: preferences.workoutLocation,
        workoutSplit: preferences.workoutSplit,
      }).toString()}`
    : "/dashboard";

  return (
    <section
      aria-labelledby="plan-title"
      className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium text-accent">Your starting point</p>
        <h1
          className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
          id="plan-title"
        >
          Your weekly plan
        </h1>
        {preferences ? (
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Exercises are selected from the catalog to match your answers. This
            initial plan uses a baseline of 3 sets per exercise; you can add
            more sets as you progress.
          </p>
        ) : (
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Complete the recommendation form to see exercises that match your
            selections.
          </p>
        )}
      </div>

      {!preferences ? (
        <div className="mt-10 text-center">
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
            href="/recommendation"
          >
            Choose your preferences
          </Link>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-3xl">
          <dl className="mb-8 grid gap-3 rounded-3xl border border-border bg-card p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">Goal</dt>
              <dd className="mt-1 font-semibold text-foreground">
                {goalLabels[preferences.goal]}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Experience</dt>
              <dd className="mt-1 font-semibold text-foreground">
                {experienceLabels[preferences.experience]}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="mt-1 font-semibold text-foreground">
                {locationLabels[preferences.workoutLocation]}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Workout split</dt>
              <dd className="mt-1 font-semibold text-foreground">
                {workoutSplitLabels[preferences.workoutSplit]}
              </dd>
            </div>
          </dl>

          {exercises.length === 0 ? (
            <p
              className="rounded-3xl border border-border bg-card p-8 text-center leading-relaxed text-muted-foreground"
              role="status"
            >
              No catalog exercises currently match all of these preferences.
              Try a different experience level, goal, or location.
            </p>
          ) : (
            <>
              <p className="mb-5 text-sm text-muted-foreground">
                {scheduledExerciseCount} selected{" "}
                {scheduledExerciseCount === 1 ? "exercise" : "exercises"} on{" "}
                {workoutDays.length} workout{" "}
                {workoutDays.length === 1 ? "day" : "days"} this week
              </p>
              <div className="space-y-5">
                {workoutDays.map(({ day, workout }) => (
                  <section
                    aria-labelledby={`day-${day.toLowerCase()}`}
                    className="rounded-3xl border border-border bg-card p-5 md:p-7"
                    key={day}
                  >
                    <div className="mb-4">
                      <h2
                        className="text-xl font-semibold text-foreground"
                        id={`day-${day.toLowerCase()}`}
                      >
                        {day} ·{" "}
                        {getWorkoutSessionTitle(
                          preferences.workoutSplit,
                          workout.number - 1,
                        )}
                      </h2>
                    </div>
                    {workout.exercises.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        No matching exercises for this workout.
                      </p>
                    ) : (
                      <ul className="divide-y divide-border">
                        {workout.exercises.map((exercise) => (
                          <li
                            className="py-4 first:pt-0 last:pb-0"
                            key={exercise.id}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                              <h3 className="font-semibold text-foreground">
                                {exercise.name}
                              </h3>
                              <span className="text-xs font-medium uppercase tracking-wider text-sage">
                                {categoryLabels[exercise.category]}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                              {exercise.instructions}
                            </p>
                            <p className="mt-2 text-sm font-medium text-foreground">
                               3 sets ·{" "}
                              {timedHoldExerciseIds.has(exercise.id)
                                ? "20–30 second hold"
                                : "8–12 reps"}
                            </p>
                            <p className="mt-2 text-xs text-muted-foreground">
                              Targets: {exercise.targetMuscles.join(", ")}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <Link
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  href={dashboardHref}
                >
                  Continue <span aria-hidden="true">→</span>
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
