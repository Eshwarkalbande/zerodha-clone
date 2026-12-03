import React, { useContext } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import GeneralContext, { GeneralContextProvider } from "./GeneralContext";

jest.mock("axios", () => ({ post: jest.fn() }));

function OpenOrderButton() {
  const { openOrderWindow } = useContext(GeneralContext);
  return (
    <button type="button" onClick={() => openOrderWindow("INFY", "BUY", 1555.45)}>
      Open order
    </button>
  );
}

function renderOrderFlow() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <GeneralContextProvider>
        <OpenOrderButton />
      </GeneralContextProvider>
    </MemoryRouter>
  );
}

test("prefills sample price and disables submission for invalid inputs", () => {
  renderOrderFlow();
  fireEvent.click(screen.getByRole("button", { name: "Open order" }));

  expect(screen.getByRole("dialog")).toBeVisible();
  expect(screen.getByLabelText("Price")).toHaveValue(1555.45);
  const submit = screen.getByRole("button", { name: "BUY order" });
  expect(submit).toBeEnabled();

  fireEvent.change(screen.getByLabelText("Quantity"), { target: { value: "1.5" } });
  expect(submit).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Quantity"), { target: { value: "2" } });
  fireEvent.change(screen.getByLabelText("Price"), { target: { value: "0" } });
  expect(submit).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Price"), { target: { value: "12.5" } });
  expect(submit).toBeEnabled();
});

test("Escape closes the order dialog", () => {
  renderOrderFlow();
  fireEvent.click(screen.getByRole("button", { name: "Open order" }));
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("successful order shows a dismissible confirmation with orders link", async () => {
  axios.post.mockResolvedValueOnce({ data: { _id: "test-order" } });
  renderOrderFlow();
  fireEvent.click(screen.getByRole("button", { name: "Open order" }));
  fireEvent.click(screen.getByRole("button", { name: "BUY order" }));

  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Order placed for INFY"));
  expect(screen.getByRole("link", { name: "View orders" })).toHaveAttribute("href", "/orders");
});
