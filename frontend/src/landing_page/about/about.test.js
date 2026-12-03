import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import AboutPage from "./AboutPage";

function renderAbout() {
  return render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AboutPage />
    </MemoryRouter>
  );
}

describe("AboutPage", () => {
  test("renders hero without removed Nithin Kamath or Rainmatter content", () => {
    renderAbout();

    expect(
      screen.getByRole("heading", { name: "About this project" })
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: /View on GitHub/i })
    ).toHaveAttribute("href", "https://github.com/Eshwarkalbande");
    expect(
      screen.getByRole("link", { name: /Explore Dashboard/i })
    ).toHaveAttribute("href", "http://localhost:3003");

    expect(screen.queryByText(/Nithin/i)).toBeNull();
    expect(screen.queryByText(/People/i)).toBeNull();
    expect(screen.queryByText(/Rainmatter/i)).toBeNull();
  });

  test("renders 4 stat cards and 6 What's inside cards with PNG icons and routes", () => {
    const { container } = renderAbout();

    expect(screen.getByText("Core Dashboard Views")).toBeVisible();
    expect(screen.getByText("UI Components")).toBeVisible();
    expect(screen.getByText("Real-time style Watchlist")).toBeVisible();
    expect(screen.getByText("Responsive Layout")).toBeVisible();

    const insideCards = Array.from(
      container.querySelectorAll(".about-inside-card")
    );
    expect(insideCards).toHaveLength(6);

    const icons = Array.from(
      container.querySelectorAll(".about-inside-icon img")
    );
    expect(icons).toHaveLength(6);
    expect(
      icons.every((img) => img.getAttribute("src").endsWith(".png"))
    ).toBe(true);

    expect(
      screen.getByRole("link", { name: /^Orders:/i })
    ).toHaveAttribute("href", "http://localhost:3003/orders");
    expect(
      screen.getByRole("link", { name: /^Holdings:/i })
    ).toHaveAttribute("href", "http://localhost:3003/holdings");
    expect(
      screen.getByRole("link", { name: /^Positions:/i })
    ).toHaveAttribute("href", "http://localhost:3003/positions");
    expect(
      screen.getByRole("link", { name: /^Funds:/i })
    ).toHaveAttribute("href", "http://localhost:3003/funds");
  });

  test("switches tech stack tabs between Frontend, Backend, and Database", () => {
    renderAbout();

    const tablist = screen.getByRole("tablist", {
      name: "Tech stack categories",
    });
    const frontendTab = within(tablist).getByRole("tab", { name: "Frontend" });
    const backendTab = within(tablist).getByRole("tab", { name: "Backend" });
    const databaseTab = within(tablist).getByRole("tab", { name: "Database" });

    expect(frontendTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("React 18")).toBeVisible();

    fireEvent.click(backendTab);
    expect(backendTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Express")).toBeVisible();
    expect(screen.getByText("bcryptjs")).toBeVisible();

    fireEvent.click(databaseTab);
    expect(databaseTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("MongoDB")).toBeVisible();
    expect(screen.getByText("Mongoose")).toBeVisible();
  });

  test("renders 4 timeline steps, single-open FAQ accordion, Built by card, and disclaimer", () => {
    renderAbout();

    expect(screen.getByText("Sign up or log in")).toBeVisible();
    expect(screen.getByText("Explore the Watchlist")).toBeVisible();
    expect(screen.getByText("Place a sample order")).toBeVisible();
    expect(screen.getByText("Track Holdings & Positions")).toBeVisible();

    const firstFaq = screen.getByRole("button", {
      name: /Is this real trading/i,
    });
    const secondFaq = screen.getByRole("button", {
      name: /Which technologies are used/i,
    });
    expect(firstFaq).toHaveAttribute("aria-expanded", "true");
    expect(secondFaq).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondFaq);
    expect(firstFaq).toHaveAttribute("aria-expanded", "false");
    expect(secondFaq).toHaveAttribute("aria-expanded", "true");

    expect(
      screen.getByRole("heading", { name: "Eshwar Kalbande" })
    ).toBeVisible();
    expect(
      screen.getByText(/B\.Tech Computer Engineering student · Nagpur/)
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: /^GitHub/i })
    ).toHaveAttribute("href", "https://github.com/Eshwarkalbande");
    expect(
      screen.getByRole("link", { name: /^LinkedIn/i })
    ).toHaveAttribute("href", "https://www.linkedin.com/in/eshwar-kalbande");

    expect(
      screen.getByText(
        "Educational project. Not affiliated with Zerodha or any brokerage. All data is sample data."
      )
    ).toBeVisible();
  });
});
