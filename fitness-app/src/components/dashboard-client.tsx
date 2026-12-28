"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Check,
  LayoutDashboard,
  LogOut,
  Utensils,
} from "lucide-react";
import type { Weekday } from "../lib/plan-preferences";
import { BrandLogo } from "./brand-logo";

export type DashboardSession = {
  id: string;
  day: Weekday;
  title: string;
  exerciseNames: string[];
};

type DashboardClientProps = {
  sessions: DashboardSession[];
  focus: string;
  planDetails: string;
  split: string;
};

const weekdayOffsets: Record<Weekday, number> = {
  Monday: 0,
  Tuesday: 1,
  Wednesday: 2,
  Thursday: 3,
  Friday: 4,
  Saturday: 5,
  Sunday: 6,
};

function getWeekKey(date: Date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const year = monday.getFullYear();
  const month = String(monday.getMonth() + 1).padStart(2, "0");
  const day = String(monday.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getSessionDateNumbers(
  sessions: DashboardSession[],
  date: Date,
) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  return Object.fromEntries(
    sessions.map((session) => {
      const sessionDate = new Date(monday);
      sessionDate.setDate(monday.getDate() + weekdayOffsets[session.day]);
      return [session.id, String(sessionDate.getDate()).padStart(2, "0")];
    }),
  );
}

function parseCompletedSessions(value: string | null) {
  if (!value) {
    return {};
  }

  const parsed: unknown = JSON.parse(value);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TypeError("Saved workout progress must be an object.");
  }

  const completedSessions: Record<string, boolean> = {};
  for (const [sessionId, isComplete] of Object.entries(parsed)) {
    if (typeof isComplete === "boolean") {
      completedSessions[sessionId] = isComplete;
    }
  }
  return completedSessions;
}

export function DashboardClient({
  sessions,
  focus,
  planDetails,
  split,
}: DashboardClientProps) {
  const [weekKey, setWeekKey] = useState<string | null>(null);
  const [completedSessions, setCompletedSessions] = useState<
    Record<string, boolean>
  >({});
  const [sessionDateNumbers, setSessionDateNumbers] = useState<
    Record<string, string>
  >({});
  const [progressError, setProgressError] = useState<string | null>(null);

  useEffect(() => {
    const currentDate = new Date();
    const currentWeekKey = getWeekKey(currentDate);
    // Calendar dates use the browser's local week and are initialized after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSessionDateNumbers(getSessionDateNumbers(sessions, currentDate));
    // Browser storage is only available after hydration, so restore it here.
    setWeekKey(currentWeekKey);

    try {
      setCompletedSessions(
        parseCompletedSessions(
          window.localStorage.getItem(
            `goodform:dashboard:completed:${currentWeekKey}`,
          ),
        ),
      );
    } catch (error) {
      console.error("Could not load saved workout progress.", error);
      setProgressError(
        "Progress could not be loaded from this browser. You can still check off sessions for now.",
      );
    }
  }, [sessions]);

  const completedCount = sessions.filter(
    ({ id }) => completedSessions[id],
  ).length;
  const progressPercent = sessions.length
    ? (completedCount / sessions.length) * 100
    : 0;

  function toggleSession(sessionId: string) {
    if (!weekKey) {
      return;
    }

    const nextCompletedSessions = {
      ...completedSessions,
      [sessionId]: !completedSessions[sessionId],
    };
    setCompletedSessions(nextCompletedSessions);

    try {
      window.localStorage.setItem(
        `goodform:dashboard:completed:${weekKey}`,
        JSON.stringify(nextCompletedSessions),
      );
      setProgressError(null);
    } catch (error) {
      console.error("Could not save workout progress.", error);
      setProgressError(
        "Progress could not be saved in this browser. Check-offs will last until you leave this page.",
      );
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8">
          <BrandLogo href="/dashboard" />
          <p className="hidden text-sm text-muted-foreground sm:block">
            A little progress adds up.
          </p>
        </div>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1280px] lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="border-b border-border bg-card/60 p-4 lg:border-b-0 lg:border-r lg:p-5">
          <div className="mb-5 hidden items-center gap-3 px-2 lg:flex">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-[#dce8da] font-semibold text-primary"
            >
              A
            </span>
            <span>
              <span className="block text-sm font-semibold">Alex Morgan</span>
              <span className="block text-xs text-muted-foreground">
                Your personal space
              </span>
            </span>
          </div>

          <nav aria-label="Dashboard navigation">
            <p className="mb-2 hidden px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground lg:block">
              Workspace
            </p>
            <div className="flex gap-2 overflow-x-auto lg:flex-col">
              <Link
                aria-current="page"
                className="inline-flex min-h-10 shrink-0 items-center gap-3 rounded-xl bg-[#e8eee6] px-3 text-sm font-semibold text-primary"
                href="/dashboard"
              >
                <LayoutDashboard aria-hidden="true" className="size-4" />
                Dashboard
              </Link>
              <Link
                className="inline-flex min-h-10 shrink-0 items-center gap-3 rounded-xl px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                href="/exercise-catalog"
              >
                <BookOpen aria-hidden="true" className="size-4" />
                Exercise catalog
              </Link>
              <Link
                className="inline-flex min-h-10 shrink-0 items-center gap-3 rounded-xl px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                href="#food-recommendations"
              >
                <Utensils aria-hidden="true" className="size-4" />
                Food recommendations
              </Link>
              <button
                className="inline-flex min-h-10 shrink-0 cursor-not-allowed items-center gap-3 rounded-xl px-3 text-sm text-muted-foreground/70 lg:hidden"
                disabled
                title="Sign out will be available when account access is connected."
                type="button"
              >
                <LogOut aria-hidden="true" className="size-4" />
                Sign out
              </button>
            </div>
          </nav>

          <div className="mt-5 hidden border-t border-border pt-4 lg:mt-8 lg:block">
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Account
            </p>
            <button
              className="inline-flex min-h-10 w-full cursor-not-allowed items-center gap-3 rounded-xl px-3 text-left text-sm text-muted-foreground/70"
              disabled
              title="Sign out will be available when account access is connected."
              type="button"
            >
              <LogOut aria-hidden="true" className="size-4" />
              Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0 px-5 py-7 md:px-8 md:py-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Your weekly rhythm
              </p>
              <h1 className="mt-2 font-serif text-4xl tracking-tight text-foreground md:text-5xl">
                Good to see you, Alex.
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Check off each session as you complete it this week.
              </p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground sm:block">
              This week · Week 1
            </span>
          </div>

          <section
            aria-label="Plan overview"
            className="mb-8 grid gap-3 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Your focus</p>
              <p className="mt-1 font-semibold text-foreground">{focus}</p>
              <p className="mt-1 text-xs text-primary">{planDetails}</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">Workout split</p>
              <p className="mt-1 font-semibold text-foreground">{split}</p>
              <p className="mt-1 text-xs text-primary">
                {sessions.length} sessions this week
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-muted-foreground">Weekly progress</p>
                <p className="text-xs font-semibold text-primary">
                  {completedCount} of {sessions.length}
                </p>
              </div>
              <div
                aria-label="Weekly workout progress"
                aria-valuemax={sessions.length}
                aria-valuemin={0}
                aria-valuenow={completedCount}
                className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
                role="progressbar"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-primary">
                {completedCount === 0
                  ? "Ready when you are"
                  : completedCount === sessions.length
                    ? "All sessions complete"
                    : "One session at a time"}
              </p>
            </div>
          </section>

          <section aria-labelledby="dashboard-workouts-title">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2
                className="text-lg font-semibold tracking-tight"
                id="dashboard-workouts-title"
              >
                Your workout plan
              </h2>
              <Link
                className="text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
                href="/recommendation"
              >
                Edit preferences <span aria-hidden="true">→</span>
              </Link>
            </div>

            {progressError ? (
              <p
                className="mb-3 rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm text-foreground"
                role="status"
              >
                {progressError}
              </p>
            ) : null}

            <div className="space-y-3">
              {sessions.map((session) => {
                const isComplete = Boolean(completedSessions[session.id]);

                return (
                  <article
                    className={`grid gap-3 rounded-2xl border bg-card p-4 transition-colors sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center ${
                      isComplete ? "border-primary/30" : "border-border"
                    }`}
                    key={session.id}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="min-w-[58px] border-r border-border pr-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {session.day.slice(0, 3)}
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {sessionDateNumbers[session.id] ?? "--"}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`text-sm font-semibold ${
                            isComplete ? "text-muted-foreground" : "text-foreground"
                          }`}
                        >
                          {session.title}
                        </h3>
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {session.exerciseNames.length
                            ? session.exerciseNames.join(" · ")
                            : "No matching exercises for this session."}
                        </p>
                      </div>
                    </div>
                    <button
                      aria-label={`${session.day} session`}
                      aria-pressed={isComplete}
                      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-wait disabled:opacity-60 ${
                        isComplete
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary"
                      }`}
                      disabled={!weekKey}
                      onClick={() => toggleSession(session.id)}
                      type="button"
                    >
                      {isComplete ? (
                        <Check aria-hidden="true" className="size-4" />
                      ) : null}
                      {isComplete ? "Completed" : "Mark complete"}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <section
              aria-labelledby="food-recommendations-title"
              className="rounded-2xl border border-border bg-card p-5"
              id="food-recommendations"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-[#edf2eb] text-primary">
                  <Utensils aria-hidden="true" className="size-4" />
                </span>
                <h2
                  className="text-sm font-semibold"
                  id="food-recommendations-title"
                >
                  Food recommendations
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Simple meal ideas to complement your goal, without making food
                feel complicated.
              </p>
              <span className="mt-3 inline-flex rounded-full bg-[#f6f2e8] px-3 py-1 text-[10px] font-medium text-[#786641]">
                Meal ideas for your week
              </span>
            </section>

            <section className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-[#edf2eb] text-primary">
                  <BookOpen aria-hidden="true" className="size-4" />
                </span>
                <h2 className="text-sm font-semibold">
                  Explore the exercise catalog
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Browse movements, instructions, and muscle groups to find what
                works for you.
              </p>
              <Link
                className="mt-3 inline-flex rounded-full bg-[#f6f2e8] px-3 py-1 text-[10px] font-medium text-primary transition-colors hover:bg-[#e8eee6]"
                href="/exercise-catalog"
              >
                Browse exercises <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
