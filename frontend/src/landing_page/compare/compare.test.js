import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import ComparePage from "./ComparePage";

describe("ComparePage", () => {
  test("renders Stocks and Plans comparison tables with best-value highlights", () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ComparePage />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Compare Stocks & Plans" })).toBeVisible();
    expect(screen.getByText("52W High")).toBeVisible();
    expect(document.querySelectorAll(".compare-best-cell").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("tab", { name: "Plans" }));
    expect(screen.getByText("STT / CTT")).toBeVisible();
    expect(screen.getByText("₹0 (Free)")).toBeVisible();
  });
});
