"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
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

function ChoiceGroup({
  name,
  legend,
  choices,
}: {
  name: string;
  legend: string;
  choices: { value: string; title: string; description: string }[];
}) {
  return (
    <fieldset className={styles.choiceGroup}>
      <legend>{legend}</legend>
      <div className={styles.choiceGrid}>
        {choices.map((choice) => (
          <label className={styles.choiceCard} key={choice.value}>
            <input type="radio" name={name} value={choice.value} required />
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

export default function RecommendationPage() {
  const [answers, setAnswers] = useState<Record<string, string> | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    setAnswers({
      goal: String(formData.get("goal") ?? ""),
      experience: String(formData.get("experience") ?? ""),
      daysPerWeek: String(formData.get("daysPerWeek") ?? ""),
      workoutLocation: String(formData.get("workoutLocation") ?? ""),
    });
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
          {answers ? "You’re ready to get started." : "Let’s make this about you."}
        </h1>
        <p className={styles.questionnaireIntro}>
          {answers
            ? "Your starting point has been saved for this session."
            : "A couple of quick questions will help us shape a plan that feels right for you. There are no wrong answers."}
        </p>

        {answers ? (
          <div className={styles.submissionComplete} role="status" aria-live="polite">
            <p>
              <strong>{answers.daysPerWeek}</strong>{" "}
              {answers.daysPerWeek === "1" ? "day" : "days"} per week
            </p>
            <button
              className={styles.continueButton}
              type="button"
              onClick={() => setAnswers(null)}
            >
              Edit answers
            </button>
          </div>
        ) : (
          <>
            <form className={styles.questionnaireForm} onSubmit={handleSubmit}>
              <ChoiceGroup
                name="goal"
                legend="What would you like to focus on?"
                choices={goals}
              />
              <ChoiceGroup
                name="experience"
                legend="How would you describe your exercise experience?"
                choices={experienceLevels}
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
                    defaultValue=""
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
              <ChoiceGroup
                name="workoutLocation"
                legend="Where will you be working out?"
                choices={workoutLocations}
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
          </>
        )}
      </section>
    </main>
  );
}
