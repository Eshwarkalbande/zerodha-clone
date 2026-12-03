import React from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Signup from "./signup/Signup";
import Login from "./login/Login";
import SupportPage from "./support/SupportPage";
import App from "../App";
import { AuthProvider } from "../AuthContext";
import { ThemeProvider } from "../ThemeContext";
import { BRAND } from "@stocknest/brand";
import HomeHero from "./home/Hero";
import Awards from "./home/Awards";
import Stats from "./home/Stats";

beforeEach(() => {
  global.fetch = jest.fn();
  window.scrollTo = jest.fn();
  window.history.replaceState({}, "", "/");
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

function renderWithProviders(element, initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <ThemeProvider>{element}</ThemeProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

function completeSignupForm(container = document) {
  fireEvent.change(within(container).getByLabelText("Name"), {
    target: { value: "Demo Person" },
  });
  fireEvent.change(within(container).getByLabelText("Email"), {
    target: { value: "demo.person@example.test" },
  });
  fireEvent.change(within(container).getByLabelText("Password"), {
    target: { value: "demo-password-123" },
  });
  fireEvent.change(within(container).getByLabelText("Confirm password"), {
    target: { value: "demo-password-123" },
  });
}

test("tagline appears in the home hero and footer", () => {
  renderWithProviders(
    <>
      <HomeHero />
      <Footer />
    </>
  );

  expect(screen.getAllByText(BRAND.tagline)).toHaveLength(2);
});

test("market showcase presents category cards with PNG icons and links to markets", () => {
  const { container } = renderWithProviders(<Awards />);

  expect(
    screen.getByRole("heading", { name: "Explore a sample market dashboard" })
  ).toBeVisible();
  expect(screen.getByText("Stocks")).toBeVisible();
  expect(screen.getAllByRole("article")).toHaveLength(6);
  const iconImages = Array.from(
    container.querySelectorAll(".market-example-icon img")
  );
  expect(iconImages).toHaveLength(6);
  expect(iconImages.every((image) => image.getAttribute("src").endsWith(".png"))).toBe(true);
  expect(
    screen.getByRole("link", { name: "Browse sample markets" })
  ).toHaveAttribute("href", "/markets");
});

test("home demo feature cards render PNG icons", () => {
  const { container } = renderWithProviders(<Stats />);

  const featureImages = Array.from(
    container.querySelectorAll(".feature-icon img")
  );
  expect(featureImages).toHaveLength(4);
  expect(featureImages.every((image) => image.getAttribute("src").endsWith(".png"))).toBe(true);
});

test("Explore menu closes on Escape, outside click, and route change", () => {
  renderWithProviders(<Navbar />);

  const explore = screen.getByRole("button", { name: "Explore" });
  fireEvent.click(explore);
  expect(explore).toHaveAttribute("aria-expanded", "true");

  fireEvent.keyDown(document, { key: "Escape" });
  expect(explore).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(explore);
  fireEvent.mouseDown(document.body);
  expect(explore).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(explore);
  fireEvent.click(screen.getByRole("menuitem", { name: "Markets" }));
  expect(explore).toHaveAttribute("aria-expanded", "false");
});

test("signup validates, succeeds, and handles duplicate emails", async () => {
  global.fetch
    .mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({
        id: "1",
        name: "Demo Person",
        email: "demo.person@example.test",
        token: "test-token",
      }),
    })
    .mockResolvedValueOnce({
      ok: false,
      status: 409,
      json: async () => ({ error: "Email already exists" }),
    });

  const firstRender = renderWithProviders(<Signup />);
  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
  expect(screen.getByText("Name is required.")).toBeVisible();
  expect(screen.getByText("Email is required.")).toBeVisible();
  completeSignupForm();
  expect(screen.getByRole("button", { name: "Show passwords" }).parentElement).toHaveClass(
    "auth-password-toggle"
  );
  expect(screen.getByRole("button", { name: "Sign up" })).toHaveClass(
    "auth-submit-button"
  );
  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

  await screen.findByText("Your demo profile has been created.");
  expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: "Go to dashboard" })).toHaveAttribute(
    "href",
    "http://localhost:3003"
  );
  expect(window.localStorage.getItem("zerodha_auth_token")).toBe("test-token");
  firstRender.unmount();
  window.localStorage.clear();

  renderWithProviders(<Signup />);
  completeSignupForm();
  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
  await waitFor(() =>
    expect(screen.getByText("An account with this email already exists.")).toBeVisible()
  );
});

test("signup shows progress and a cold-start message while submitting", async () => {
  jest.useFakeTimers();
  let resolveFetch;
  global.fetch.mockReturnValue(
    new Promise((resolve) => {
      resolveFetch = resolve;
    })
  );

  renderWithProviders(<Signup />);
  completeSignupForm();
  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));

  const submit = screen.getByRole("button", { name: /Creating profile/ });
  expect(submit).toBeDisabled();
  act(() => jest.advanceTimersByTime(3000));
  expect(screen.getByText(/Waking up the demo server/)).toBeVisible();

  await act(async () => {
    resolveFetch({
      ok: false,
      status: 400,
      json: async () => ({ error: "Test response" }),
    });
  });
  expect(screen.getByText("Test response")).toBeVisible();
  jest.useRealTimers();
});

test("navbar routes change content without leaving the app", async () => {
  render(
    <MemoryRouter initialEntries={["/"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );
  const nav = within(screen.getByRole("navigation", { name: "Primary navigation" }));
  const routes = [
    ["Login", "Log in to your demo profile", "/login"],
    ["Open account", "Create a demo profile", "/signup"],
    ["About", "About this project", "/about"],
    ["Product", "Technology", "/product"],
    ["Pricing", "Pricing", "/pricing"],
    ["Support", "Support Portal", "/support"],
  ];

  await screen.findByRole("link", { name: "Open account" });
  expect(document.title).toBe(`${BRAND.name} | ${BRAND.tagline}`);
  routes.forEach(([label, heading, path]) => {
    fireEvent.click(nav.getByRole("link", { name: label }));
    expect(screen.getByRole("heading", { name: heading })).toBeVisible();
    expect(nav.getByRole("link", { name: label })).toHaveAttribute("href", path);
    expect(nav.getByRole("link", { name: label })).toHaveAttribute("aria-current", "page");
    const pageTitle = {
      "/login": "Log in",
      "/signup": "Sign up",
      "/about": "About",
      "/product": "Product",
      "/pricing": "Pricing",
      "/support": "Support",
    }[path];
    expect(document.title).toBe(`${pageTitle} | ${BRAND.name}`);
  });
});

test("product calls to action do not link back to the same page", () => {
  render(
    <MemoryRouter initialEntries={["/product"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );
  const links = screen.getAllByRole("link");
  const learnMoreLinks = links.filter((link) => link.textContent.trim() === "Learn More");
  const tryDemoLinks = links.filter((link) => link.textContent.trim().startsWith("Try Demo"));

  expect(learnMoreLinks).toHaveLength(5);
  learnMoreLinks.forEach((link) => expect(link).toHaveAttribute("href", "/about"));
  expect(tryDemoLinks.some((link) => link.getAttribute("href") === "/product")).toBe(false);
  expect(tryDemoLinks.find((link) => link.getAttribute("href") === "https://zerodha.com/varsity/")).toHaveAttribute("target", "_blank");
});

test("every page route renders without prohibited external product or support links", () => {
  const routes = ["/", "/signup", "/login", "/about", "/product", "/pricing", "/support"];
  const prohibited = /signup\.zerodha\.com|kite\.zerodha\.com|console\.zerodha\.com|coin\.zerodha\.com|support\.zerodha\.com/i;

  routes.forEach((route) => {
    const { unmount } = render(
      <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    );
    document.querySelectorAll("a").forEach((anchor) => {
      expect(anchor.getAttribute("href") || "").not.toMatch(prohibited);
    });
    unmount();
  });
});

test("unknown route offers a working home link", () => {
  render(
    <MemoryRouter initialEntries={["/not-a-route"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
});

test("mobile navigation toggles and closes after choosing a route", () => {
  renderWithProviders(<Navbar />);

  const toggle = screen.getByRole("button", { name: "Toggle navigation" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(screen.getByRole("link", { name: "Pricing" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("login validates input, creates a session, and shows the dashboard link", async () => {
  window.history.replaceState(
    {},
    "",
    `/login?next=${encodeURIComponent("http://localhost:3003/")}`
  );
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      id: "2",
      name: "Demo Person",
      email: "demo.person@example.test",
      token: "login-token",
    }),
  });
  renderWithProviders(<Login />);

  fireEvent.click(screen.getByRole("button", { name: "Log in" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email address.");
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "demo.person@example.test" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "demo-password-123" },
  });
  expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
  expect(screen.getByRole("button", { name: "Show password" }).parentElement).toHaveClass(
    "auth-password-toggle"
  );
  expect(screen.getByRole("button", { name: "Log in" })).toHaveClass("auth-submit-button");
  fireEvent.click(screen.getByRole("button", { name: "Log in" }));

  expect(await screen.findByText(/You’re signed in as/)).toBeVisible();
  expect(screen.getByRole("link", { name: "Back to Home" })).toHaveAttribute("href", "/");
  expect(window.localStorage.getItem("zerodha_auth_token")).toBe("login-token");
  expect(screen.getByRole("link", { name: "Continue to dashboard" })).toHaveAttribute(
    "href",
    "http://localhost:3003/"
  );
  window.history.replaceState({}, "", "/");
});

test("dark-mode choice is applied and persisted", async () => {
  renderWithProviders(<Navbar />);
  const toggle = await screen.findByRole("button", { name: "Switch to dark mode" });
  fireEvent.click(toggle);
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  expect(window.localStorage.getItem("zerodha_theme")).toBe("dark");
  expect(screen.getByRole("button", { name: "Switch to light mode" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
});

test("signed-in navbar exposes the account menu", async () => {
  window.localStorage.setItem("zerodha_auth_token", "test-token");
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      id: "3",
      name: "Asha Demo",
      email: "asha@example.test",
    }),
  });
  renderWithProviders(<Navbar />);

  const accountButton = await screen.findByRole("button", {
    name: "Account menu for Asha Demo",
  });
  fireEvent.click(accountButton);
  expect(screen.getByRole("menuitem", { name: "Dashboard" })).toHaveAttribute(
    "href",
    "http://localhost:3003"
  );
  expect(screen.getByRole("menuitem", { name: "Log out" })).toBeVisible();
});

test("navbar opens the AI assistant and provides a WhatsApp contact link", () => {
  const { container } = renderWithProviders(<Navbar />);

  expect(container.querySelector(".nav-assistant-image")).toHaveAttribute(
    "src",
    "/media/images/tradebuddy-avatar.png"
  );
  expect(container.querySelector(".nav-whatsapp-image")).toHaveAttribute(
    "src",
    "/media/images/whatsapp-mark.png"
  );

  fireEvent.click(screen.getByRole("button", { name: "Open AI assistant chat" }));
  expect(screen.getByRole("dialog", { name: BRAND.bot })).toBeInTheDocument();
  expect(container.querySelector(".ai-chat-avatar")).toHaveAttribute(
    "src",
    "/media/images/tradebuddy-avatar.png"
  );

  const whatsappLink = screen.getByRole("link", {
    name: "Open WhatsApp with a support message and choose a recipient",
  });
  expect(whatsappLink.getAttribute("href")).toContain("https://wa.me/?text=");
  expect(whatsappLink).toHaveAttribute("target", "_blank");
});

test("AI assistant sends the current conversation and displays Gemini replies", async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ reply: "Use the Product page to explore the demo." }),
  });
  renderWithProviders(<Navbar />);

  fireEvent.click(screen.getByRole("button", { name: "Open AI assistant chat" }));
  fireEvent.change(screen.getByLabelText(`Message ${BRAND.bot}`), {
    target: { value: "Where can I explore the app?" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));

  expect(await screen.findByText("Use the Product page to explore the demo.")).toBeInTheDocument();
  const [, request] = global.fetch.mock.calls[0];
  expect(JSON.parse(request.body).messages).toEqual([
    { role: "user", text: "Where can I explore the app?" },
  ]);
});

test("AI assistant displays backend configuration errors", async () => {
  global.fetch.mockResolvedValueOnce({
    ok: false,
    json: async () => ({ error: "Gemini chat is not configured on the server." }),
  });
  renderWithProviders(<Navbar />);

  fireEvent.click(screen.getByRole("button", { name: "Open AI assistant chat" }));
  fireEvent.change(screen.getByLabelText(`Message ${BRAND.bot}`), {
    target: { value: "How do I use this app?" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Gemini chat is not configured on the server."
  );
});

test("AI assistant explains when the backend chat route is unavailable", async () => {
  global.fetch.mockResolvedValueOnce({
    ok: false,
    status: 404,
    json: async () => {
      throw new Error("not JSON");
    },
  });
  renderWithProviders(<Navbar />);

  fireEvent.click(screen.getByRole("button", { name: "Open AI assistant chat" }));
  fireEvent.change(screen.getByLabelText(`Message ${BRAND.bot}`), {
    target: { value: "How do I use this app?" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "The assistant endpoint is unavailable. Restart the backend"
  );
});

test("external links are identified and the footer returns to the page top", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Footer />
    </MemoryRouter>
  );

  const careersLink = screen.getByRole("link", { name: /Careers/ });
  expect(careersLink).toHaveAttribute("target", "_blank");
  expect(careersLink).toHaveAttribute("rel", "noopener noreferrer");
  expect(careersLink).toHaveTextContent("opens in a new tab");

  fireEvent.click(screen.getByRole("button", { name: "Back to top" }));
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
});

test("support search filters topics and can be cleared", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SupportPage />
    </MemoryRouter>
  );

  const search = screen.getByRole("searchbox", { name: "Search help topics" });
  fireEvent.change(search, { target: { value: "NRI" } });
  expect(screen.getByText("NRI Account Opening")).toBeVisible();
  expect(screen.queryByText("Online Account Opening")).toBeNull();

  fireEvent.change(search, { target: { value: "no matching topic" } });
  fireEvent.click(screen.getByRole("button", { name: "Clear search field" }));
  expect(search).toHaveValue("");
  expect(screen.getByText("Online Account Opening")).toBeVisible();
});
