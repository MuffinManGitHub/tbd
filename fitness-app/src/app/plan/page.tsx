import Link from "next/link";
import { Suspense } from "react";
import { BrandLogo } from "../../components/brand-logo";
import { SiteFooter } from "../../components/site-footer";
import {
  getEligibleExercises,
  type Exercise,
  type ExerciseLocation,
  type ExperienceLevel,
  type TrainingGoal,
} from "../../lib/exercise-catalog";

type PlanSearchParams = {
  goal?: string | string[];
  experience?: string | string[];
  daysPerWeek?: string | string[];
  workoutLocation?: string | string[];
};

type PlanPreferences = {
  goal: TrainingGoal;
  experience: ExperienceLevel;
  daysPerWeek: number;
  workoutLocation: ExerciseLocation;
};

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

const categoryLabels = {
  strength: "Strength",
  cardio: "Cardio",
  mobility: "Mobility",
} as const;

function getSingleValue(value: string | string[] | undefined) {
  return typeof value === "string" ? value : null;
}

function isTrainingGoal(value: string | null): value is TrainingGoal {
  return (
    value === "build-muscle" ||
    value === "lose-weight" ||
    value === "maintain"
  );
}

function isExperienceLevel(value: string | null): value is ExperienceLevel {
  return (
    value === "beginner" ||
    value === "intermediate" ||
    value === "advanced"
  );
}

function isExerciseLocation(value: string | null): value is ExerciseLocation {
  return value === "home" || value === "gym";
}

function parsePlanPreferences(
  searchParams: PlanSearchParams,
): PlanPreferences | null {
  const goal = getSingleValue(searchParams.goal);
  const experience = getSingleValue(searchParams.experience);
  const daysPerWeek = getSingleValue(searchParams.daysPerWeek);
  const workoutLocation = getSingleValue(searchParams.workoutLocation);

  if (
    !isTrainingGoal(goal) ||
    !isExperienceLevel(experience) ||
    !isExerciseLocation(workoutLocation) ||
    !daysPerWeek ||
    !/^[1-7]$/.test(daysPerWeek)
  ) {
    return null;
  }

  return {
    goal,
    experience,
    daysPerWeek: Number(daysPerWeek),
    workoutLocation,
  };
}

function distributeExercises(exercises: readonly Exercise[], sessionCount: number) {
  const sessions = Array.from({ length: sessionCount }, (_, index) => ({
    number: index + 1,
    exercises: [] as Exercise[],
  }));

  exercises.forEach((exercise, index) => {
    sessions[index % sessionCount].exercises.push(exercise);
  });

  return sessions;
}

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
      daysPerWeek: String(preferences.daysPerWeek),
      workoutLocation: preferences.workoutLocation,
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
  const sessions = preferences
    ? distributeExercises(exercises, preferences.daysPerWeek)
    : [];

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
            is an initial plan preview; sets, reps, and progression will be
            added later.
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
              <dt className="text-muted-foreground">Availability</dt>
              <dd className="mt-1 font-semibold text-foreground">
                {preferences.daysPerWeek}{" "}
                {preferences.daysPerWeek === 1 ? "day" : "days"} per week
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
                {exercises.length} matching{" "}
                {exercises.length === 1 ? "exercise" : "exercises"} across{" "}
                {sessions.length}{" "}
                {sessions.length === 1 ? "session" : "sessions"}
              </p>
              <div className="space-y-5">
                {sessions.map((session) => (
                  <section
                    aria-labelledby={`session-${session.number}`}
                    className="rounded-3xl border border-border bg-card p-5 md:p-7"
                    key={session.number}
                  >
                    <div className="mb-4 flex items-baseline justify-between gap-4">
                      <h2
                        className="text-xl font-semibold text-foreground"
                        id={`session-${session.number}`}
                      >
                        Session {session.number}
                      </h2>
                      <span className="text-sm text-muted-foreground">
                        {session.exercises.length}{" "}
                        {session.exercises.length === 1
                          ? "exercise"
                          : "exercises"}
                      </span>
                    </div>
                    {session.exercises.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        No matching exercises assigned to this session.
                      </p>
                    ) : (
                      <ul className="divide-y divide-border">
                        {session.exercises.map((exercise) => (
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
            </>
          )}
        </div>
      )}
    </section>
  );
}
