import Link from "next/link";
import { BrandLogo } from "../../components/brand-logo";
import {
  exerciseCatalog,
  type ExerciseCategory,
  type ExerciseEquipment,
  type ExerciseLocation,
  type ExperienceLevel,
  type TrainingGoal,
} from "../../lib/exercise-catalog";

const categoryOrder: ExerciseCategory[] = ["strength", "cardio", "mobility"];

const categoryLabels: Record<ExerciseCategory, string> = {
  strength: "Strength",
  cardio: "Cardio",
  mobility: "Mobility",
};

const equipmentLabels: Record<ExerciseEquipment, string> = {
  none: "No equipment",
  "stable-surface": "Stable surface",
  step: "Step or stair",
  dumbbells: "Dumbbells",
  barbell: "Barbell",
  "pull-up-bar": "Pull-up bar",
  "leg-press-machine": "Leg press machine",
  "leg-extension-machine": "Leg extension machine",
  "leg-curl-machine": "Leg curl machine",
  "cable-machine": "Cable machine",
  "stationary-bike": "Stationary bike",
  treadmill: "Treadmill",
};

const locationLabels: Record<ExerciseLocation, string> = {
  home: "Home",
  gym: "Gym",
};

const experienceLabels: Record<ExperienceLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const goalLabels: Record<TrainingGoal, string> = {
  "build-muscle": "Build muscle",
  "lose-weight": "Lose weight or body fat",
  maintain: "Maintain",
};

export default function ExerciseCatalogPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 md:px-8">
        <BrandLogo href="/" />
        <Link
          className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          href="/recommendation"
        >
          Back to recommendations
        </Link>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <section aria-labelledby="catalog-title" className="max-w-2xl">
          <p className="text-sm font-medium text-accent">Goodform movement library</p>
          <h1
            className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
            id="catalog-title"
          >
            Exercise catalog
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A curated set of movements with equipment, location, experience, and
            goal tags to support future plan recommendations.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {exerciseCatalog.length} exercises
          </p>
        </section>

        <div className="mt-12 space-y-14">
          {categoryOrder.map((category) => {
            const exercises = exerciseCatalog.filter(
              (exercise) => exercise.category === category,
            );

            return (
              <section
                aria-labelledby={`category-${category}`}
                key={category}
              >
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <h2
                    className="text-2xl font-semibold tracking-tight text-foreground"
                    id={`category-${category}`}
                  >
                    {categoryLabels[category]}
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {exercises.length} {exercises.length === 1 ? "movement" : "movements"}
                  </span>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {exercises.map((exercise) => (
                    <li
                      className="flex flex-col rounded-3xl border border-border bg-card p-6"
                      key={exercise.id}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold text-foreground">
                          {exercise.name}
                        </h3>
                        <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-muted-foreground">
                          {exercise.movementPattern}
                        </span>
                      </div>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {exercise.instructions}
                      </p>

                      <dl className="mt-5 grid gap-3 border-t border-border pt-4 text-sm">
                        <div>
                          <dt className="font-medium text-foreground">
                            Target areas
                          </dt>
                          <dd className="mt-1 text-muted-foreground">
                            {exercise.targetMuscles.join(", ")}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-foreground">
                            Equipment
                          </dt>
                          <dd className="mt-1 text-muted-foreground">
                            {exercise.equipment
                              .map((item) => equipmentLabels[item])
                              .join(", ")}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-foreground">
                            Location
                          </dt>
                          <dd className="mt-1 text-muted-foreground">
                            {exercise.locations
                              .map((item) => locationLabels[item])
                              .join(", ")}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-foreground">
                            Experience
                          </dt>
                          <dd className="mt-1 text-muted-foreground">
                            {exercise.experienceLevels
                              .map((item) => experienceLabels[item])
                              .join(", ")}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-medium text-foreground">Goal tags</dt>
                          <dd className="mt-1 text-muted-foreground">
                            {exercise.goals
                              .map((item) => goalLabels[item])
                              .join(", ")}
                          </dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}