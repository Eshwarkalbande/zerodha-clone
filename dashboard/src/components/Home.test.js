import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

jest.mock("./Dashboard", () => function DashboardStub() {
  return <div>Authenticated dashboard content</div>;
});

beforeEach(() => {
  window.localStorage.clear();
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ id: "1", name: "Asha Demo", email: "asha@example.test" }),
  });
});

test("dashboard verifies the cookie session and shows the authenticated user", async () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  expect(await screen.findByText("Asha Demo")).toBeInTheDocument();
  expect(screen.getByText("Authenticated dashboard content")).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(
    "http://localhost:3002/api/me",
    expect.objectContaining({ credentials: "include" })
  );
});
