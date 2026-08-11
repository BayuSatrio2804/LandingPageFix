import { render } from "@testing-library/react";

import { FleetJourney } from "@/components/sections/FleetJourney";
import { siteContent } from "@/content/site-content";

it("keeps plane and specifications in one fleet stage", () => {
  const { container } = render(
    <FleetJourney aircraft={siteContent.aircraft} />,
  );

  expect(container.querySelector("[data-jet]")).not.toBeNull();
  expect(container.querySelector("[data-plane-mask]")).not.toBeNull();
  expect(container.querySelector("[data-blueprint-mask]")).not.toBeNull();
  expect(container.querySelector("[data-spec-scene]")).not.toBeNull();
});
