import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteContent } from "@/content/site-content";

it("opens and closes the compact navigation", async () => {
  const user = userEvent.setup();
  render(<SiteHeader navigation={siteContent.navigation} contact={siteContent.contact} />);

  await user.click(screen.getByLabelText("Open menu"));
  expect(screen.getByRole("dialog", { hidden: true })).toHaveAttribute(
    "aria-label",
    "Navigation",
  );

  await user.keyboard("{Escape}");
  expect(
    screen.queryByRole("dialog", { hidden: true }),
  ).not.toBeInTheDocument();
});

it("renders one shared moving logo", () => {
  const { container } = render(
    <SiteHeader navigation={siteContent.navigation} contact={siteContent.contact} />,
  );

  expect(container.querySelectorAll("[data-moving-logo]")).toHaveLength(1);
  expect(container.querySelectorAll("[data-hover-copy]")).toHaveLength(
    siteContent.navigation.length + 2,
  );
});
