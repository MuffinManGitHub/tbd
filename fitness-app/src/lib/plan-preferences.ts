import type {
  Exercise,
  ExerciseLocation,
  ExperienceLevel,
  TrainingGoal,
} from "./exercise-catalog";

export type PlanSearchParams = {
  goal?: string | string[];
  experience?: string | string[];
  daysPerWeek?: string | string[];
  workoutLocation?: string | string[];
};

export type PlanPreferences = {
  goal: TrainingGoal;
  experience: ExperienceLevel;
  daysPerWeek: number;
  workoutLocation: ExerciseLocation;
};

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

export function parsePlanPreferences(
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

export function distributeExercises(
  exercises: readonly Exercise[],
  sessionCount: number,
) {
  if (!Number.isInteger(sessionCount) || sessionCount < 1) {
    return [];
  }

  const sessions = Array.from({ length: sessionCount }, (_, index) => ({
    number: index + 1,
    exercises: [] as Exercise[],
  }));

  exercises.forEach((exercise, index) => {
    sessions[index % sessionCount].exercises.push(exercise);
  });

  return sessions;
}
