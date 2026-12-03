import React from "react";
import { act, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import axios from "axios";
import { ApiFallbackNotice, ApiLoadingState, useApiData } from "./useApiData";

jest.mock("axios", () => ({ get: jest.fn() }));

function ApiConsumer({ fallback }) {
  const result = useApiData("/allHoldings", fallback);
  return (
    <>
      <ApiLoadingState loading={result.loading} />
      <ApiFallbackNotice
        visible={result.usingFallback && result.showFallbackNotice}
        onDismiss={result.dismissFallbackNotice}
      />
      <p>{result.data.map((item) => item.name).join(",")}</p>
    </>
  );
}

test("uses fallback data and displays a dismissible offline notice", async () => {
  const originalError = console.error;
  console.error = jest.fn();
  axios.get.mockRejectedValueOnce(new Error("offline"));

  render(<ApiConsumer fallback={[{ name: "SAMPLE" }]} />);

  expect(screen.getByText("SAMPLE")).toBeVisible();
  await screen.findByText("Showing sample data (demo server offline)");
  const notice = screen.getByRole("status");
  expect(notice).toHaveTextContent("Showing sample data (demo server offline)");
  act(() => {
    screen.getByRole("button", { name: "Dismiss sample data notice" }).click();
  });
  expect(screen.queryByText("Showing sample data (demo server offline)")).toBeNull();
  console.error = originalError;
});

test("shows the cold-start notice after three seconds", () => {
  jest.useFakeTimers();
  render(<ApiLoadingState loading />);
  expect(screen.queryByText(/Waking up the demo server/)).toBeNull();
  act(() => jest.advanceTimersByTime(3000));
  expect(screen.getByText(/Waking up the demo server, this can take up to 30 seconds/)).toBeVisible();
  jest.useRealTimers();
});
