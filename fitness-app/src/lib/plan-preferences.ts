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
  daysPerWeek?: string | string[];
  workoutLocation?: string | string[];
  workoutSplit?: string | string[];
};

export type PlanPreferences = {
  goal: TrainingGoal;
  experience: ExperienceLevel;
  daysPerWeek: number;
  workoutLocation: ExerciseLocation;
  workoutSplit: WorkoutSplit | null;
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

export type WeeklyScheduleDay = {
  day: Weekday;
  workout: WorkoutSession | null;
};

const weekdays: readonly Weekday[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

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
  ["shoulders", "core"],
  ["legs", "core"],
];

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
  const daysPerWeek = getSingleValue(searchParams.daysPerWeek);
  const workoutLocation = getSingleValue(searchParams.workoutLocation);
  const workoutSplit = getSingleValue(searchParams.workoutSplit);

  if (
    !isTrainingGoal(goal) ||
    !isExperienceLevel(experience) ||
    !isExerciseLocation(workoutLocation) ||
    (searchParams.workoutSplit !== undefined && !isWorkoutSplit(workoutSplit)) ||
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
    workoutSplit: isWorkoutSplit(workoutSplit) ? workoutSplit : null,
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
      return "Body-part workout";
  }
}

export function getWorkoutDayIndexes(workoutCount: number) {
  if (
    !Number.isInteger(workoutCount) ||
    workoutCount < 1 ||
    workoutCount > weekdays.length
  ) {
    return [];
  }

  let bestIndexes: number[] = [];
  let bestScore = Number.POSITIVE_INFINITY;

  for (let mask = 1; mask < 1 << weekdays.length; mask += 1) {
    const indexes = weekdays
      .map((_, index) => index)
      .filter((index) => (mask & (1 << index)) !== 0);
    if (indexes.length !== workoutCount) {
      continue;
    }

    const gaps = indexes.map((index, position) => {
      const next = indexes[(position + 1) % indexes.length];
      return (next - index + weekdays.length) % weekdays.length;
    });
    const adjacentWorkoutDays = gaps.filter((gap) => gap === 1).length;
    const hasBoundaryConsecutiveWorkouts =
      indexes[0] === 0 && indexes[indexes.length - 1] === weekdays.length - 1;
    const spacingPenalty = gaps.reduce(
      (total, gap) => total + (gap * workoutCount - weekdays.length) ** 2,
      0,
    );
    const score =
      adjacentWorkoutDays * 1000 +
      (hasBoundaryConsecutiveWorkouts ? 100 : 0) +
      spacingPenalty;

    if (score < bestScore) {
      bestScore = score;
      bestIndexes = indexes;
    }
  }

  return bestIndexes;
}

export function createWeeklySchedule(
  exercises: readonly Exercise[],
  workoutCount: number,
  split: WorkoutSplit,
): WeeklyScheduleDay[] {
  const sessions = createWorkoutSessions(exercises, workoutCount, split);
  const workoutDays = new Map(
    getWorkoutDayIndexes(workoutCount).map((dayIndex, sessionIndex) => [
      dayIndex,
      sessions[sessionIndex],
    ]),
  );

  return weekdays.map((day, dayIndex) => ({
    day,
    workout: workoutDays.get(dayIndex) ?? null,
  }));
}
