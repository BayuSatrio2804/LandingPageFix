import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { HeroJourney } from "@/components/sections/HeroJourney";
import { siteContent } from "@/content/site-content";

it("renders source headings and opens booking", async () => {
  const onBook = vi.fn();
  const user = userEvent.setup();
  render(<HeroJourney content={siteContent.hero} onBook={onBook} />);

  expect(screen.getByRole("heading", { name: "We are movement" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "We are distinction" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Book the Flight" }));
  expect(onBook).toHaveBeenCalledOnce();
});

it("exposes each measured hero layer without a duplicate window logo", () => {
  const { container } = render(
    <HeroJourney content={siteContent.hero} onBook={() => undefined} />,
  );

  expect(container.querySelector("[data-hero-background]")).not.toBeNull();
  expect(container.querySelector("[data-hero-content]")).not.toBeNull();
  expect(container.querySelector("[data-hero-sky]")).not.toBeNull();
  expect(container.querySelector("[data-window-panel]")).not.toBeNull();
  expect(container.querySelector("[data-window-knob]")).not.toBeNull();
  expect(container.querySelector("[data-window-knob-2]")).not.toBeNull();
  expect(container.querySelector("[data-window-front-over]")).not.toBeNull();
  expect(container.querySelector(".heroWindowLogo")).toBeNull();
});
