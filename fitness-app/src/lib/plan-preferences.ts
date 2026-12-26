import type {
  Exercise,
  ExerciseLocation,
  ExperienceLevel,
  TrainingGoal,
} from "./exercise-catalog";

export type WorkoutSplit =
  | "full-body"
  | "upper-lower"
  | "push-pull-legs"
  | "body-part";

export type PlanSearchParams = {
  goal?: string | string[];
  experience?: string | string[];
  workoutLocation?: string | string[];
  workoutSplit?: string | string[];
};

export type PlanPreferences = {
  goal: TrainingGoal;
  experience: ExperienceLevel;
  workoutLocation: ExerciseLocation;
  workoutSplit: WorkoutSplit;
};

export type WorkoutFocus =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "legs"
  | "core";

export type WorkoutSession = {
  number: number;
  focus: readonly WorkoutFocus[];
  exercises: Exercise[];
};

export type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type WorkoutDay = {
  day: Weekday;
  workout: WorkoutSession;
};

const fullBodyFocus: readonly WorkoutFocus[] = [
  "chest",
  "back",
  "shoulders",
  "biceps",
  "triceps",
  "legs",
  "core",
];

const upperBodyFocus: readonly WorkoutFocus[] = [
  "chest",
  "back",
  "shoulders",
  "biceps",
  "triceps",
  "core",
];

const lowerBodyFocus: readonly WorkoutFocus[] = ["legs", "core"];

const pushFocus: readonly WorkoutFocus[] = ["chest", "shoulders", "triceps"];
const pullFocus: readonly WorkoutFocus[] = ["back", "biceps", "core"];
const legFocus: readonly WorkoutFocus[] = ["legs", "core"];

const bodyPartFocus: readonly (readonly WorkoutFocus[])[] = [
  ["chest", "triceps"],
  ["back", "biceps"],
  ["shoulders"],
  ["legs"],
  ["biceps", "triceps", "core"],
];

const workoutDaysBySplit: Record<WorkoutSplit, readonly Weekday[]> = {
  "full-body": ["Monday", "Wednesday", "Friday"],
  "upper-lower": ["Monday", "Tuesday", "Thursday", "Friday"],
  "push-pull-legs": ["Monday", "Wednesday", "Friday"],
  "body-part": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
};

const muscleGroupByTarget: Record<string, WorkoutFocus> = {
  back: "back",
  biceps: "biceps",
  calves: "legs",
  chest: "chest",
  core: "core",
  glutes: "legs",
  hamstrings: "legs",
  legs: "legs",
  quads: "legs",
  shoulders: "shoulders",
  triceps: "triceps",
  "upper back": "back",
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

function isWorkoutSplit(value: string | null): value is WorkoutSplit {
  return (
    value === "full-body" ||
    value === "upper-lower" ||
    value === "push-pull-legs" ||
    value === "body-part"
  );
}

export function parsePlanPreferences(
  searchParams: PlanSearchParams,
): PlanPreferences | null {
  const goal = getSingleValue(searchParams.goal);
  const experience = getSingleValue(searchParams.experience);
  const workoutLocation = getSingleValue(searchParams.workoutLocation);
  const workoutSplit = getSingleValue(searchParams.workoutSplit);

  if (
    !isTrainingGoal(goal) ||
    !isExperienceLevel(experience) ||
    !isExerciseLocation(workoutLocation) ||
    !isWorkoutSplit(workoutSplit)
  ) {
    return null;
  }

  return {
    goal,
    experience,
    workoutLocation,
    workoutSplit,
  };
}

function getSessionFocus(
  split: WorkoutSplit,
  sessionIndex: number,
): readonly WorkoutFocus[] {
  switch (split) {
    case "full-body":
      return fullBodyFocus;
    case "upper-lower":
      return sessionIndex % 2 === 0 ? upperBodyFocus : lowerBodyFocus;
    case "push-pull-legs":
      return [pushFocus, pullFocus, legFocus][sessionIndex % 3];
    case "body-part":
      return bodyPartFocus[sessionIndex % bodyPartFocus.length];
  }
}

function exerciseTargetsFocus(exercise: Exercise, focus: WorkoutFocus) {
  return exercise.targetMuscles.some(
    (target) => muscleGroupByTarget[target.toLowerCase()] === focus,
  );
}

export function createWorkoutSessions(
  exercises: readonly Exercise[],
  sessionCount: number,
  split: WorkoutSplit,
): WorkoutSession[] {
  if (!Number.isInteger(sessionCount) || sessionCount < 1) {
    return [];
  }

  return Array.from({ length: sessionCount }, (_, sessionIndex) => {
    const focus = getSessionFocus(split, sessionIndex);
    const selectedIds = new Set<string>();
    const sessionExercises: Exercise[] = [];

    for (const target of focus) {
      const candidates = exercises.filter(
        (exercise) =>
          exercise.category === "strength" &&
          !selectedIds.has(exercise.id) &&
          exerciseTargetsFocus(exercise, target),
      );
      if (candidates.length === 0) {
        continue;
      }

      const selected =
        candidates[sessionIndex % candidates.length];
      selectedIds.add(selected.id);
      sessionExercises.push(selected);
    }

    return {
      number: sessionIndex + 1,
      focus,
      exercises: sessionExercises,
    };
  });
}

export function getWorkoutSessionTitle(
  split: WorkoutSplit,
  sessionIndex: number,
) {
  switch (split) {
    case "full-body":
      return "Full body";
    case "upper-lower":
      return sessionIndex % 2 === 0 ? "Upper body" : "Lower body";
    case "push-pull-legs":
      return ["Push", "Pull", "Legs"][sessionIndex % 3];
    case "body-part":
      return ["Chest & triceps", "Back & biceps", "Shoulders", "Legs", "Arms"][
        sessionIndex % bodyPartFocus.length
      ];
  }
}

export function createWeeklySchedule(
  exercises: readonly Exercise[],
  split: WorkoutSplit,
): WorkoutDay[] {
  const days = workoutDaysBySplit[split];
  const sessions = createWorkoutSessions(exercises, days.length, split);

  return days.map((day, index) => ({
    day,
    workout: sessions[index],
  }));
}
