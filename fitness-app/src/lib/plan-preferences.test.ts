import { describe, expect, it } from "vitest";
import { getEligibleExercises } from "./exercise-catalog";
import {
  distributeExercises,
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
});
