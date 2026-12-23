"use client";

import { Suspense, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "../../components/brand-logo";
import styles from "./recommendation.module.css";

const goals = [
  {
    value: "build-muscle",
    title: "Build muscle",
    description: "Get stronger and build lean muscle.",
  },
  {
    value: "lose-weight",
    title: "Lose weight or body fat",
    description: "Work toward a weight or body-composition goal.",
  },
  {
    value: "maintain",
    title: "Maintain my physique",
    description: "Keep up the habits and progress you have now.",
  },
];

const experienceLevels = [
  {
    value: "beginner",
    title: "I’m just getting started",
    description: "I’m new to exercise or getting back into it.",
  },
  {
    value: "intermediate",
    title: "I have some experience",
    description: "I exercise now and then and know the basics.",
  },
  {
    value: "advanced",
    title: "I’m experienced",
    description: "I have a regular routine and feel confident training.",
  },
];

const workoutLocations = [
  {
    value: "home",
    title: "At home",
    description: "Work out in your own space.",
  },
  {
    value: "gym",
    title: "At the gym",
    description: "Use equipment at a gym or fitness center.",
  },
];

const workoutSplits = [
  {
    value: "full-body",
    label: "Full body",
    description: "Train your whole body each workout.",
  },
  {
    value: "upper-lower",
    label: "Upper / lower",
    description: "Alternate upper-body and lower-body workouts.",
  },
  {
    value: "push-pull-legs",
    label: "Push / pull / legs",
    description: "Separate pushing, pulling, and leg workouts.",
  },
  {
    value: "body-part",
    label: "Body-part split",
    description: "Focus on different muscle groups each workout.",
  },
] as const;

function ChoiceGroup({
  name,
  legend,
  choices,
  defaultValue,
}: {
  name: string;
  legend: string;
  choices: { value: string; title: string; description: string }[];
  defaultValue: string | null;
}) {
  return (
    <fieldset className={styles.choiceGroup}>
      <legend>{legend}</legend>
      <div className={styles.choiceGrid}>
        {choices.map((choice) => (
          <label className={styles.choiceCard} key={choice.value}>
            <input
              type="radio"
              name={name}
              value={choice.value}
              defaultChecked={choice.value === defaultValue}
              required
            />
            <span className={styles.choiceIndicator} aria-hidden="true" />
            <span className={styles.choiceCopy}>
              <strong>{choice.title}</strong>
              <span>{choice.description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function RecommendationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultGoal = searchParams.get("goal");
  const defaultExperience = searchParams.get("experience");
  const defaultDaysPerWeek = searchParams.get("daysPerWeek");
  const defaultWorkoutLocation = searchParams.get("workoutLocation");
  const defaultWorkoutSplit = searchParams.get("workoutSplit");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchParams = new URLSearchParams();

    for (const field of [
      "goal",
      "experience",
      "daysPerWeek",
      "workoutLocation",
      "workoutSplit",
    ]) {
      searchParams.set(field, String(formData.get(field) ?? ""));
    }

    router.push(`/plan?${searchParams.toString()}`);
  }

  return (
    <main className={styles.questionnairePage}>
      <header className={`site-header ${styles.questionnaireHeader}`}>
        <BrandLogo href="/" />
        <Link className={styles.questionnaireBack} href="/">
          <span aria-hidden="true">←</span> Back
        </Link>
      </header>

      <section className={styles.questionnaireContent} aria-labelledby="questionnaire-title">
        <p className={`eyebrow ${styles.questionnaireEyebrow}`}>YOUR STARTING POINT · 01 OF 03</p>
        <h1 className={styles.questionnaireTitle} id="questionnaire-title">
          Let’s make this about you.
        </h1>
        <p className={styles.questionnaireIntro}>
          A couple of quick questions will help us shape a plan that feels right
          for you. There are no wrong answers.
        </p>

        <form
          key={searchParams.toString()}
          className={styles.questionnaireForm}
          onSubmit={handleSubmit}
        >
          <ChoiceGroup
            name="goal"
            legend="What would you like to focus on?"
            choices={goals}
            defaultValue={defaultGoal}
          />
          <ChoiceGroup
            name="experience"
            legend="How would you describe your exercise experience?"
            choices={experienceLevels}
            defaultValue={defaultExperience}
          />
          <fieldset className={styles.choiceGroup}>
            <legend>How many days a week are you available to work out?</legend>
            <label className={styles.dropdownCard}>
              <span className={styles.dropdownCopy}>
                <strong>Days per week</strong>
                <span>Choose how often you’re available.</span>
              </span>
              <select
                aria-label="Days available per week"
                name="daysPerWeek"
                defaultValue={defaultDaysPerWeek ?? ""}
                required
              >
                <option value="" disabled>
                  Select days
                </option>
                {Array.from({ length: 7 }, (_, index) => {
                  const days = index + 1;

                  return (
                    <option key={days} value={days}>
                      {days} {days === 1 ? "day" : "days"}
                    </option>
                  );
                })}
              </select>
            </label>
          </fieldset>
          <fieldset className={styles.choiceGroup}>
            <legend>What would you like to target?</legend>
            <label className={styles.dropdownCard}>
              <span className={styles.dropdownCopy}>
                <strong>Workout split</strong>
                <span>Choose how you’d like to focus your workouts.</span>
              </span>
              <select
                aria-label="Workout split"
                name="workoutSplit"
                defaultValue={defaultWorkoutSplit ?? ""}
                required
              >
                <option value="" disabled>
                  Select a workout split
                </option>
                {workoutSplits.map((split) => (
                  <option key={split.value} value={split.value}>
                    {split.label} — {split.description}
                  </option>
                ))}
              </select>
            </label>
          </fieldset>
          <ChoiceGroup
            name="workoutLocation"
            legend="Where will you be working out?"
            choices={workoutLocations}
            defaultValue={defaultWorkoutLocation}
          />
          <button className={styles.continueButton} type="submit">
            Continue
            <ArrowRight aria-hidden="true" className={styles.continueIcon} />
          </button>
        </form>

        <p className={styles.questionnaireNote}>
          Your answers help personalize your suggestions. You can update them
          anytime.
        </p>
      </section>
    </main>
  );
}

export default function RecommendationPage() {
  return (
    <Suspense
      fallback={
        <main className={styles.questionnairePage}>
          <p className={styles.questionnaireIntro}>Loading your answers…</p>
        </main>
      }
    >
      <RecommendationContent />
    </Suspense>
  );
}
