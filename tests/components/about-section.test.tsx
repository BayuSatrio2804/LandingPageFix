import { render, screen } from "@testing-library/react";
import { AboutSection } from "@/components/sections/AboutSection";
import { siteContent } from "@/content/site-content";

it("renders the company statement and four features", () => {
  render(<AboutSection content={siteContent.about} />);

  expect(screen.getByText(siteContent.about.statement)).toBeInTheDocument();
  for (const feature of siteContent.about.features) {
    expect(screen.getByRole("heading", { name: feature.title })).toBeInTheDocument();
  }
});

