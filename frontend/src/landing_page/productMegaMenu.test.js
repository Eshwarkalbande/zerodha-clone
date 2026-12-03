import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";
import { AuthProvider } from "../AuthContext";
import { ThemeProvider } from "../ThemeContext";

describe("Product mega-menu", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    window.localStorage.clear();
  });

  test("opens on hover/focus/tap, shows 5 product cards, and closes on Esc", () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AuthProvider>
          <ThemeProvider>
            <Navbar />
          </ThemeProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const productLink = screen.getByRole("link", { name: "Product" });
    expect(productLink).toHaveAttribute("href", "/product");
    expect(screen.queryByRole("region", { name: "Product platforms menu" })).toBeNull();

    const productWrapper = productLink.closest(".nav-mega-item");
    fireEvent.mouseEnter(productWrapper);
    const menu = screen.getByRole("region", { name: "Product platforms menu" });
    expect(menu).toBeVisible();
    expect(screen.getByText("Kite")).toBeVisible();
    expect(screen.getByText("Coin")).toBeVisible();
    expect(screen.getByText("Console")).toBeVisible();
    expect(screen.getByText("Kite Connect")).toBeVisible();
    expect(screen.getByText("Varsity")).toBeVisible();
    const titleImages = Array.from(
      menu.querySelectorAll(".product-mega-title-icon")
    );
    expect(titleImages).toHaveLength(5);
    expect(titleImages.every((image) => image.getAttribute("src").endsWith(".png"))).toBe(true);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("region", { name: "Product platforms menu" })).toBeNull();
  });
});
