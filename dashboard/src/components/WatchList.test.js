import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { GeneralContextProvider } from "./GeneralContext";
import WatchList from "./WatchList";

jest.mock("axios", () => ({ post: jest.fn(), get: jest.fn() }));

jest.mock("./DoughnoutChart", () => ({
  DoughnutChart: () => <div data-testid="doughnut-chart" />,
}));

test("watchlist search filters instruments and updates the result count", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
    </MemoryRouter>
  );

  const search = screen.getByRole("searchbox", { name: "Search watchlist" });
  fireEvent.change(search, { target: { value: "infy" } });
  expect(screen.getByText("INFY")).toBeVisible();
  expect(screen.queryByText("TCS")).toBeNull();
  expect(screen.getByText("1 / 9")).toBeVisible();
});

test("renders all nine instruments with two-decimal prices and the sample chart title", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
    </MemoryRouter>
  );

  expect(screen.getAllByRole("listitem")).toHaveLength(9);
  expect(screen.getByText("116.80")).toBeVisible();
  expect(screen.getByText("779.80")).toBeVisible();
  expect(screen.getByText("2112.40")).toBeVisible();
  expect(screen.getByText("Price mix (sample data)")).toBeVisible();
});
