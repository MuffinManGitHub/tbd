import { Suspense } from "react";
import { DashboardClient, type DashboardSession } from "../../components/dashboard-client";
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

const splitLabels: Record<WorkoutSplit, string> = {
  "full-body": "Full body",
  "upper-lower": "Upper / lower",
  "push-pull-legs": "Push / pull / legs",
  "body-part": "Body-part split",
};

const placeholderSessions: DashboardSession[] = [
  {
    id: "Monday",
    day: "Monday",
    title: "Full-body strength",
    exerciseNames: ["Squat", "Press", "Row", "Core"],
  },
  {
    id: "Wednesday",
    day: "Wednesday",
    title: "Full-body strength",
    exerciseNames: ["Hinge", "Chest", "Back", "Core"],
  },
  {
    id: "Friday",
    day: "Friday",
    title: "Full-body strength",
    exerciseNames: ["Legs", "Shoulders", "Arms", "Core"],
  },
];

export default function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<PlanSearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8">
          <p className="text-muted-foreground">Loading your dashboard…</p>
        </main>
      }
    >
      <DashboardContent searchParams={searchParams} />
    </Suspense>
  );
}

async function DashboardContent({
  searchParams,
}: {
  searchParams: Promise<PlanSearchParams>;
}) {
  const preferences = parsePlanPreferences(await searchParams);
  const sessions: DashboardSession[] = preferences
    ? createWeeklySchedule(
        getEligibleExercises({
          goal: preferences.goal,
          experience: preferences.experience,
          location: preferences.workoutLocation,
        }),
        preferences.workoutSplit,
      ).map(({ day, workout }) => ({
        id: day,
        day,
        title: getWorkoutSessionTitle(
          preferences.workoutSplit,
          workout.number - 1,
        ),
        exerciseNames: workout.exercises.map(({ name }) => name),
      }))
    : placeholderSessions;

  const focus = preferences ? goalLabels[preferences.goal] : "Build muscle";
  const planDetails = preferences
    ? `${experienceLabels[preferences.experience]} · ${locationLabels[preferences.workoutLocation]}`
    : "Intermediate · Gym";
  const split = preferences
    ? splitLabels[preferences.workoutSplit]
    : "Full body";

  return (
    <DashboardClient
      sessions={sessions}
      focus={focus}
      planDetails={planDetails}
      split={split}
    />
  );
}