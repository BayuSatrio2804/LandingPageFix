import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "@/app/page";

it("assembles the source sections inside one Barba container", async () => {
  const user = userEvent.setup();
  const { container } = render(<Home />);

  const barbaContainers = container.querySelectorAll('[data-barba="container"]');
  expect(barbaContainers).toHaveLength(1);

  const sections = Array.from(
    barbaContainers[0].querySelectorAll("section[id], footer[id]"),
    (element) => element.id,
  );
  expect(sections).toEqual([
    "hero",
    "about",
    "flight",
    "benefits",
    "data",
    "global",
    "contact",
  ]);

  expect(container.querySelectorAll("[data-moving-logo]")).toHaveLength(1);
  expect(
    barbaContainers[0].querySelectorAll(
      ':scope > section[aria-label="Aircraft specifications"]',
    ),
  ).toHaveLength(0);
  expect(
    barbaContainers[0].querySelector(
      '#flight [aria-label="Aircraft specifications"]',
    ),
  ).not.toBeNull();

  for (const anchor of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    expect(document.querySelector(anchor.hash)).not.toBeNull();
  }

  await user.click(screen.getByRole("button", { name: /book the flight/i }));
  expect(screen.getByRole("dialog", { name: "Contact" })).toBeInTheDocument();
});
