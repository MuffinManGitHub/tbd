import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  DashboardClient,
  getSessionDateNumbers,
  type DashboardSession,
} from "./dashboard-client";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const sessions: DashboardSession[] = [
  {
    id: "Monday",
    day: "Monday",
    title: "Full body",
    exerciseNames: ["Goblet squat", "Push-up"],
  },
  {
    id: "Wednesday",
    day: "Wednesday",
    title: "Full body",
    exerciseNames: ["Dumbbell row"],
  },
];

describe("getSessionDateNumbers", () => {
  it("uses the current local week's calendar dates for each workout day", () => {
    expect(
      getSessionDateNumbers(
        [
          ...sessions,
          {
            id: "Friday",
            day: "Friday",
            title: "Full body",
            exerciseNames: ["Bodyweight squat"],
          },
        ],
        new Date(2026, 11, 30, 12),
      ),
    ).toEqual({
      Monday: "28",
      Wednesday: "30",
      Friday: "01",
    });
  });
});

function renderDashboard() {
  return render(
    <DashboardClient
      sessions={sessions}
      focus="Build muscle"
      planDetails="Intermediate · Gym"
      split="Full body"
    />,
  );
}

describe("DashboardClient", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("shows generated sessions and lets the user check off a session", async () => {
    renderDashboard();

    expect(screen.getByText("Goblet squat · Push-up")).toBeInTheDocument();
    expect(screen.getByText("0 of 2")).toBeInTheDocument();

    const mondaySession = await screen.findByRole("button", {
      name: "Monday session",
    });
    await waitFor(() => expect(mondaySession).toBeEnabled());
    fireEvent.click(mondaySession);

    expect(mondaySession).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("1 of 2")).toBeInTheDocument();
    const savedProgressKey = Object.keys(window.localStorage).find((key) =>
      key.startsWith("goodform:dashboard:completed:"),
    );
    expect(savedProgressKey).toBeDefined();
    expect(
      JSON.parse(window.localStorage.getItem(savedProgressKey ?? "") ?? "null"),
    ).toEqual({ Monday: true });
  });

  it("restores this week's completed sessions from browser storage", async () => {
    const monday = new Date();
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const weekKey = [
      monday.getFullYear(),
      String(monday.getMonth() + 1).padStart(2, "0"),
      String(monday.getDate()).padStart(2, "0"),
    ].join("-");
    window.localStorage.setItem(
      `goodform:dashboard:completed:${weekKey}`,
      JSON.stringify({ Monday: true }),
    );

    renderDashboard();

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Monday session" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText("1 of 2")).toBeInTheDocument();
    });
  });
});
