import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../../AuthContext";
import { LEARN_ARTICLES } from "../../data/learnArticles";
import LearnPage from "./LearnPage";
import LearnArticlePage from "./LearnArticlePage";
import {
  getLearnProgressKey,
  readCompletedSlugs,
  toggleSlugCompleted,
} from "./learnProgress";

describe("Learn progress logic and pages", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("persists completed articles separately per user", () => {
    const userA = { id: "u1", email: "a@example.test" };
    const userB = { id: "u2", email: "b@example.test" };

    expect(getLearnProgressKey(userA)).not.toBe(getLearnProgressKey(userB));

    toggleSlugCompleted(userA, LEARN_ARTICLES[0].slug);
    expect(readCompletedSlugs(userA)).toEqual([LEARN_ARTICLES[0].slug]);
    expect(readCompletedSlugs(userB)).toEqual([]);

    toggleSlugCompleted(userA, LEARN_ARTICLES[0].slug);
    expect(readCompletedSlugs(userA)).toEqual([]);
  });

  test("LearnPage filters by category and tracks completion count", () => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AuthProvider>
          <LearnPage initialLoadDelayMs={0} />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByTestId("learn-progress-summary")).toHaveTextContent(
      `0 of ${LEARN_ARTICLES.length} completed`
    );
    const thumbImages = Array.from(
      container.querySelectorAll(".learn-card-thumb img")
    );
    expect(thumbImages).toHaveLength(LEARN_ARTICLES.length);
    expect(thumbImages.every((image) => image.getAttribute("src").endsWith(".png"))).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Technical" }));
    expect(
      screen.getByRole("heading", {
        name: "Reading Candlestick Charts Without the Noise",
      })
    ).toBeVisible();
    expect(
      screen.queryByRole("heading", {
        name: "SIP vs. Lumpsum: How Compounding Behaves",
      })
    ).toBeNull();
  });

  test("LearnArticlePage toggles completion status", () => {
    render(
      <MemoryRouter
        initialEntries={[`/learn/${LEARN_ARTICLES[0].slug}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AuthProvider>
          <Routes>
            <Route path="/learn/:slug" element={<LearnArticlePage />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    const completeBtn = screen.getByRole("button", { name: "Mark as complete" });
    fireEvent.click(completeBtn);
    expect(screen.getByRole("button", { name: "Completed" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(readCompletedSlugs(null)).toContain(LEARN_ARTICLES[0].slug);
  });
});
