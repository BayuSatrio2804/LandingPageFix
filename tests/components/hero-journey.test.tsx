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

