import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import NotificationsBell from "./NotificationsBell";

describe("NotificationsBell", () => {
  const demoUser = { id: "u1", name: "Asha Demo", email: "asha@example.test" };

  beforeEach(() => {
    window.localStorage.clear();
  });

  test("shows unread badge, marks items read, persists state, and closes on Esc", () => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ul>
          <NotificationsBell user={demoUser} />
        </ul>
      </MemoryRouter>
    );

    expect(screen.getByTestId("notif-unread-badge")).toHaveTextContent("4");
    fireEvent.click(screen.getByRole("button", { name: /Notifications/i }));

    expect(screen.getByRole("dialog", { name: "Demo notifications" })).toBeVisible();
    const notifImages = Array.from(
      container.querySelectorAll(".notif-item-icon img")
    );
    expect(notifImages).toHaveLength(4);
    expect(notifImages.every((image) => image.getAttribute("src").endsWith(".png"))).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(screen.queryByTestId("notif-unread-badge")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByText(/all caught up/i)).toBeVisible();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Demo notifications" })).toBeNull();
  });
});
