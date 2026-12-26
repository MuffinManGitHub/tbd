import { describe, expect, it } from "vitest";
import { getEligibleExercises } from "./exercise-catalog";
import {
  createWeeklySchedule,
  createWorkoutSessions,
  getWorkoutSessionTitle,
  parsePlanPreferences,
} from "./plan-preferences";

describe("parsePlanPreferences", () => {
  const validParams = {
    goal: "build-muscle",
    experience: "beginner",
    workoutLocation: "home",
    workoutSplit: "full-body",
  };

  it("accepts complete goal, experience, location, and split preferences", () => {
    expect(parsePlanPreferences(validParams)).toEqual(validParams);
  });

  it("rejects unknown values and missing workout splits", () => {
    expect(
      parsePlanPreferences({
        ...validParams,
        goal: "unknown",
      }),
    ).toBeNull();
    expect(
      parsePlanPreferences({
        ...validParams,
        workoutSplit: undefined,
      }),
    ).toBeNull();
  });

  it("rejects duplicate and missing query values", () => {
    expect(
      parsePlanPreferences({
        ...validParams,
        goal: ["build-muscle", "maintain"],
      }),
    ).toBeNull();
    expect(
      parsePlanPreferences({
        ...validParams,
        workoutLocation: undefined,
      }),
    ).toBeNull();
    expect(
      parsePlanPreferences({
        ...validParams,
        workoutSplit: "unknown",
      }),
    ).toBeNull();
  });

});

describe("exercise planning", () => {
  it("includes new leg exercises for matching location and experience", () => {
    const beginnerHome = getEligibleExercises({
      goal: "build-muscle",
      experience: "beginner",
      location: "home",
    });
    const advancedHome = getEligibleExercises({
      goal: "build-muscle",
      experience: "advanced",
      location: "home",
    });
    const advancedGym = getEligibleExercises({
      goal: "build-muscle",
      experience: "advanced",
      location: "gym",
    });

    expect(beginnerHome.map(({ id }) => id)).toContain("supported-split-squat");
    expect(beginnerHome.map(({ id }) => id)).not.toContain("pistol-squat-to-box");
    expect(advancedHome.map(({ id }) => id)).toContain("pistol-squat-to-box");
    expect(advancedHome.map(({ id }) => id)).not.toContain("leg-extension");
    expect(advancedGym.map(({ id }) => id)).toEqual(
      expect.arrayContaining([
        "barbell-front-squat",
        "barbell-romanian-deadlift",
        "leg-extension",
        "seated-leg-curl",
      ]),
    );
  });

  it("returns no exercises for preferences outside the catalog", () => {
    expect(
      getEligibleExercises({
        goal: "unknown" as never,
        experience: "beginner",
        location: "home",
      }),
    ).toEqual([]);
  });

  it("chooses full-body exercises by target group without duplicates in a session", () => {
    const eligible = getEligibleExercises({
      goal: "build-muscle",
      experience: "beginner",
      location: "home",
    });
    const [session] = createWorkoutSessions(eligible, 1, "full-body");
    const ids = session.exercises.map((exercise) => exercise.id);

    expect(session.focus).toEqual([
      "chest",
      "back",
      "shoulders",
      "biceps",
      "triceps",
      "legs",
      "core",
    ]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(session.exercises.length).toBeGreaterThanOrEqual(4);
    expect(session.exercises.length).toBe(session.focus.length);
    expect(session.exercises.every((exercise) => exercise.category === "strength")).toBe(
      true,
    );
    expect(
      session.exercises.some((exercise) =>
        exercise.targetMuscles.some((muscle) =>
          ["biceps", "triceps"].includes(muscle.toLowerCase()),
        ),
      ),
    ).toBe(true);
    expect(
      session.exercises.some((exercise) =>
        exercise.targetMuscles.some((muscle) => muscle.toLowerCase() === "core"),
      ),
    ).toBe(true);
  });

  it("cycles split focus by available day and permits exercise repeats between sessions", () => {
    const eligible = getEligibleExercises({
      goal: "build-muscle",
      experience: "advanced",
      location: "gym",
    });
    const sessions = createWorkoutSessions(eligible, 4, "push-pull-legs");

    expect(sessions.map((session) => session.focus)).toEqual([
      ["chest", "shoulders", "triceps"],
      ["back", "biceps", "core"],
      ["legs", "core"],
      ["chest", "shoulders", "triceps"],
    ]);
    expect(
      sessions[0].exercises.every((exercise) =>
        exercise.targetMuscles.every(
          (muscle) => muscle.toLowerCase() !== "biceps",
        ),
      ),
    ).toBe(true);
    expect(
      sessions[1].exercises.every((exercise) =>
        exercise.targetMuscles.every(
          (muscle) => muscle.toLowerCase() !== "triceps",
        ),
      ),
    ).toBe(true);
    const firstSessionIds = new Set(
      sessions[0].exercises.map((exercise) => exercise.id),
    );
    expect(
      sessions[3].exercises.some((exercise) => firstSessionIds.has(exercise.id)),
    ).toBe(true);
    for (const session of sessions) {
      const ids = session.exercises.map((exercise) => exercise.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("alternates upper/lower days and cycles body-part days", () => {
    const eligible = getEligibleExercises({
      goal: "build-muscle",
      experience: "intermediate",
      location: "gym",
    });

    expect(
      createWorkoutSessions(eligible, 4, "upper-lower").map(
        (session) => session.focus,
      ),
    ).toEqual([
      ["chest", "back", "shoulders", "biceps", "triceps", "core"],
      ["legs", "core"],
      ["chest", "back", "shoulders", "biceps", "triceps", "core"],
      ["legs", "core"],
    ]);

    expect(
      createWorkoutSessions(eligible, 5, "body-part").map(
        (session) => session.focus,
      ),
    ).toEqual([
      ["chest", "triceps"],
      ["back", "biceps"],
      ["shoulders"],
      ["legs"],
      ["biceps", "triceps", "core"],
    ]);

    expect(
      Array.from({ length: 4 }, (_, index) =>
        getWorkoutSessionTitle("upper-lower", index),
      ),
    ).toEqual(["Upper body", "Lower body", "Upper body", "Lower body"]);
    expect(
      Array.from({ length: 4 }, (_, index) =>
        getWorkoutSessionTitle("push-pull-legs", index),
      ),
    ).toEqual(["Push", "Pull", "Legs", "Push"]);
    expect(getWorkoutSessionTitle("full-body", 0)).toBe("Full body");
    expect(
      Array.from({ length: 5 }, (_, index) =>
        getWorkoutSessionTitle("body-part", index),
      ),
    ).toEqual([
      "Chest & triceps",
      "Back & biceps",
      "Shoulders",
      "Legs",
      "Arms",
    ]);
  });

  it("uses the fixed weekday schedule for each split", () => {
    expect(
      createWeeklySchedule([], "full-body").map(({ day }) => day),
    ).toEqual(["Monday", "Wednesday", "Friday"]);
    expect(
      createWeeklySchedule([], "push-pull-legs").map(({ day }) => day),
    ).toEqual(["Monday", "Wednesday", "Friday"]);
    expect(
      createWeeklySchedule([], "upper-lower").map(({ day }) => day),
    ).toEqual(["Monday", "Tuesday", "Thursday", "Friday"]);
    expect(
      createWeeklySchedule([], "body-part").map(({ day }) => day),
    ).toEqual(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  });
});
