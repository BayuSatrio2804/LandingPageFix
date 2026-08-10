import { render, screen } from "@testing-library/react";
import { GlobalJourney } from "@/components/sections/GlobalJourney";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { siteContent } from "@/content/site-content";

it("renders source cities and static globe fallback", () => {
  render(<GlobalJourney content={siteContent.global} reducedMotion />);

  expect(screen.getByRole("img", { name: "Global flight network" })).toBeInTheDocument();
  for (const city of siteContent.global.cities) {
    expect(screen.getByRole("heading", { name: city.name })).toBeInTheDocument();
  }
});

it("renders contact and legal links", () => {
  render(<SiteFooter contact={siteContent.contact} />);

  expect(screen.getByRole("link", { name: siteContent.contact.email })).toHaveAttribute(
    "href",
    "mailto:" + siteContent.contact.email,
  );
  expect(screen.getByRole("link", { name: siteContent.contact.phoneLabel })).toHaveAttribute(
    "href",
    siteContent.contact.phoneHref,
  );
  expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
    "href",
    siteContent.contact.privacyHref,
  );
});

