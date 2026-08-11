import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { siteContent } from "@/content/site-content";

it("keeps every benefit in the document", () => {
  render(<BenefitsSection benefits={siteContent.benefits} />);

  for (const benefit of siteContent.benefits) {
    expect(screen.getByRole("heading", { name: benefit.title })).toBeInTheDocument();
  }

  expect(screen.getByRole("heading", { name: "Pets" }).closest("article")).toHaveAttribute(
    "data-active",
    "true",
  );
  expect(
    screen.getByRole("heading", { name: "24/7 availability" }).closest("article"),
  ).toHaveAttribute("data-active", "false");
});

it("opens, switches, and closes benefit rows by click", async () => {
  const user = userEvent.setup();
  render(<BenefitsSection benefits={siteContent.benefits} />);

  const pets = screen.getByRole("button", { name: /Pets/i }).closest("article");
  const availability = screen.getByRole("button", { name: /24\/7 availability/i }).closest("article");

  await user.click(screen.getByRole("button", { name: /24\/7 availability/i }));
  expect(pets).toHaveAttribute("data-active", "false");
  expect(availability).toHaveAttribute("data-active", "true");

  await user.click(screen.getByRole("button", { name: /24\/7 availability/i }));
  expect(availability).toHaveAttribute("data-active", "false");
});
