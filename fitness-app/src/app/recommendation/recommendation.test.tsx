import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RecommendationPage from "./page";

let searchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => searchParams,
}));

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("RecommendationPage query state", () => {
  beforeEach(() => {
    searchParams = new URLSearchParams();
  });

  it("preselects partial preferences passed for editing", async () => {
    searchParams = new URLSearchParams({
      goal: "lose-weight",
      daysPerWeek: "4",
      workoutSplit: "upper-lower",
    });

    render(<RecommendationPage />);

    await waitFor(() =>
      expect(screen.getByRole("radio", { name: /lose weight/i })).toBeChecked(),
    );
    expect(screen.getByRole("combobox", { name: /days available/i })).toHaveValue(
      "4",
    );
    expect(screen.getByRole("combobox", { name: /workout split/i })).toHaveValue(
      "upper-lower",
    );
  });

  it("clears stale selections after browser back or forward navigation", async () => {
    searchParams = new URLSearchParams({
      goal: "build-muscle",
      experience: "beginner",
      workoutLocation: "home",
    });
    const { rerender } = render(<RecommendationPage />);

    await waitFor(() =>
      expect(screen.getByRole("radio", { name: /build muscle/i })).toBeChecked(),
    );

    searchParams = new URLSearchParams({
      goal: "maintain",
      experience: "advanced",
      workoutLocation: "gym",
    });
    rerender(<RecommendationPage />);

    await waitFor(() => {
      expect(screen.getByRole("radio", { name: /maintain my physique/i })).toBeChecked();
      expect(screen.getByRole("radio", { name: /experienced/i })).toBeChecked();
      expect(screen.getByRole("radio", { name: /at the gym/i })).toBeChecked();
    });
  });

  it("does not preselect unknown query values", async () => {
    searchParams = new URLSearchParams({
      goal: "unknown",
      experience: "unknown",
      workoutLocation: "unknown",
    });

    render(<RecommendationPage />);

    await waitFor(() =>
      expect(
        screen
          .getAllByRole("radio")
          .every((radio) => !(radio as HTMLInputElement).checked),
      ).toBe(true),
    );
  });
});
