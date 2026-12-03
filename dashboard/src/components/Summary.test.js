import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Summary from "./Summary";

jest.mock("../hooks/useApiData", () => ({
  useApiData: (_endpoint, fallback) => ({
    data: fallback,
    loading: false,
    usingFallback: false,
    showFallbackNotice: false,
    dismissFallbackNotice: jest.fn(),
  }),
  ApiFallbackNotice: () => null,
  ApiLoadingState: () => null,
}));

test("Summary renders metric cards with PNG icons", () => {
  const { container } = render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Summary />
    </MemoryRouter>
  );

  expect(screen.getByText("Equity margin")).toBeVisible();
  const metricImages = Array.from(container.querySelectorAll(".metric-icon img"));
  expect(metricImages).toHaveLength(4);
  expect(metricImages.every((image) => image.getAttribute("src").endsWith(".png"))).toBe(true);
});
