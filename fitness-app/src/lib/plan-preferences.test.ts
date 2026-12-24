import { describe, expect, it } from "vitest";
import { getEligibleExercises } from "./exercise-catalog";
import {
  createWeeklySchedule,
  createWorkoutSessions,
  distributeExercises,
  getWorkoutDayIndexes,
  getWorkoutSessionTitle,
  parsePlanPreferences,
} from "./plan-preferences";

describe("parsePlanPreferences", () => {
  const validParams = {
    goal: "build-muscle",
    experience: "beginner",
    daysPerWeek: "3",
    workoutLocation: "home",
    workoutSplit: "full-body",
  };

  it("accepts valid 1-7 day preferences", () => {
    for (let day = 1; day <= 7; day += 1) {
      expect(
        parsePlanPreferences({
          ...validParams,
          daysPerWeek: String(day),
        }),
      ).toMatchObject({ daysPerWeek: day });
    }
  });

  it("rejects unknown values and out-of-range availability", () => {
    expect(
      parsePlanPreferences({
        ...validParams,
        goal: "unknown",
      }),
    ).toBeNull();
    expect(
      parsePlanPreferences({
        ...validParams,
        daysPerWeek: "8",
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

  it("continues to accept older links without a workout split", () => {
    expect(
      parsePlanPreferences({
        goal: validParams.goal,
        experience: validParams.experience,
        daysPerWeek: validParams.daysPerWeek,
        workoutLocation: validParams.workoutLocation,
      }),
    ).toMatchObject({
      workoutSplit: null,
    });
  });
});

describe("exercise planning", () => {
  it("returns no exercises for preferences outside the catalog", () => {
    expect(
      getEligibleExercises({
        goal: "unknown" as never,
        experience: "beginner",
        location: "home",
      }),
    ).toEqual([]);
  });

  it("creates one session for each available day, including empty sessions", () => {
    const exercise = getEligibleExercises({
      goal: "build-muscle",
      experience: "beginner",
      location: "home",
    })[0];

    expect(exercise).toBeDefined();

    const sessions = distributeExercises([exercise], 7);
    expect(sessions).toHaveLength(7);
    expect(sessions.filter((session) => session.exercises.length === 0)).toHaveLength(
      6,
    );
  });

  it("does not distribute exercises to an invalid session count", () => {
    expect(distributeExercises([], 0)).toEqual([]);
    expect(distributeExercises([], 1.5)).toEqual([]);
    expect(distributeExercises([], Number.POSITIVE_INFINITY)).toEqual([]);
    expect(distributeExercises([], Number.NaN)).toEqual([]);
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
      ["shoulders", "core"],
      ["legs", "core"],
      ["chest", "triceps"],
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
    ).toEqual(Array(5).fill("Body-part workout"));
  });

  it("lays workouts out across weekdays with rest days and avoids consecutive days when possible", () => {
    for (let workoutCount = 1; workoutCount <= 7; workoutCount += 1) {
      const indexes = getWorkoutDayIndexes(workoutCount);
      expect(indexes).toHaveLength(workoutCount);

      const schedule = createWeeklySchedule([], workoutCount, "full-body");
      expect(schedule.map((day) => day.day)).toEqual([
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ]);
      expect(schedule.filter((day) => day.workout !== null)).toHaveLength(
        workoutCount,
      );
      expect(schedule.filter((day) => day.workout === null)).toHaveLength(
        7 - workoutCount,
      );
    }

    for (let workoutCount = 1; workoutCount <= 3; workoutCount += 1) {
      const indexes = new Set(getWorkoutDayIndexes(workoutCount));
      for (const index of indexes) {
        expect(indexes.has((index + 1) % 7)).toBe(false);
      }
    }

    expect(getWorkoutDayIndexes(4)).not.toContain(6);
  });
});
