import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { BRAND } from "@stocknest/brand";
import TopBar from "./TopBar";

test("top bar shows the authenticated user's name, initials, and tooltip tagline", async () => {
  render(
    <MemoryRouter>
      <TopBar user={{ name: "Asha Demo", email: "asha@example.test" }} />
    </MemoryRouter>
  );

  expect(screen.getByText("Asha Demo")).toBeInTheDocument();
  expect(screen.getByLabelText("Signed in as Asha Demo")).toBeInTheDocument();
  expect(screen.getByText("AD")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Frontend home" })).toHaveAttribute(
    "href",
    "http://localhost:3001"
  );

  fireEvent.mouseOver(screen.getByText("NIFTY 50").closest(".index-chip"));
  expect(await screen.findByText(BRAND.tagline)).toBeInTheDocument();
});
