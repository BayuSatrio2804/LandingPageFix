import { render, screen } from "@testing-library/react";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { siteContent } from "@/content/site-content";

it("keeps every benefit in the document", () => {
  render(<BenefitsSection benefits={siteContent.benefits} />);

  for (const benefit of siteContent.benefits) {
    expect(screen.getByRole("heading", { name: benefit.title })).toBeInTheDocument();
  }
});

